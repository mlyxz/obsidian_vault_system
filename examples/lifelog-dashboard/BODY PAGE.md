---
obsidianUIMode: preview
obsidianEditingMode: live
---
```dataviewjs
(async () => {

// ── Matisse palette ───────────────────────────────────────────────────
const C = {
  vermilion:"#C03828", cobalt:"#2E6A9F", ochre:"#C4913A", viridian:"#5A8265",
  carbon:"#1A1919", mid:"#2E2B2A", muted:"#726D67", faint:"#B3ADA7",
  cream:"#F8F7F4", panel:"#EDE9E2",
};
const F = "'DM Sans','PingFang SC','Noto Sans SC',sans-serif";

// ── QuickAdd trigger ──────────────────────────────────────────────────
function trigger(key) {
  window.__logTarget = key;
  const cmd = Object.values(app.commands.commands).find(c => c.name === "QuickAdd: Lifelog");
  if (cmd) app.commands.executeCommandById(cmd.id);
  else new Notice('QuickAdd macro "Lifelog" not found');
}

// ── Data ─────────────────────────────────────────────────────────────
// Example-repo adaptation: resolve the data folder relative to this file, so the
// dashboard renders whether you open the repo root OR this folder as the vault.
// In your own vault, just hardcode the path: dv.pages('"2 Life/Lifelog/Body Measurement"')
// Use dv.currentFilePath (a plain string the renderer always provides) rather
// than dv.current() — the latter depends on this file being in Dataview's
// metadata index and can return undefined depending on how the vault is opened.
const cfp  = dv.currentFilePath;
const base = cfp.includes("/") ? cfp.slice(0, cfp.lastIndexOf("/")) : "";
const srcFolder = (base ? base + "/" : "") + "2 Life/Lifelog/Body Measurement";
const allPages = dv.pages('"' + srcFolder + '"').sort(p => p.date, 'asc');
const allArr   = allPages.array();
if (!allArr.length) { dv.el("p","No records"); return; }

const last = allArr[allArr.length - 1];
const prev = allArr.length > 1 ? allArr[allArr.length - 2] : null;

// ── Helpers ───────────────────────────────────────────────────────────
function calcFatKg(p) {
  return p?.fat_kg ?? (p?.weight_kg != null && p?.body_fat_pct != null
    ? +(p.weight_kg * p.body_fat_pct / 100).toFixed(2) : null);
}
function calcMuscleKg(p) {
  return p?.muscle_kg ?? (p?.weight_kg != null && p?.muscle_pct != null
    ? +(p.weight_kg * p.muscle_pct / 100).toFixed(2) : null);
}

function trendBadge(curr, prev, hib) {
  if (curr == null || prev == null) return `<span style="font-size:10px;color:${C.faint}">—</span>`;
  const d = +(curr - prev).toFixed(1);
  if (d === 0) return `<span style="font-size:10px;color:${C.faint}">—</span>`;
  const up = d > 0, good = hib ? up : !up;
  const [bg,fg,bd] = good
    ? ["rgba(90,130,101,0.10)",C.viridian,"rgba(90,130,101,0.30)"]
    : ["rgba(192,56,40,0.08)",C.vermilion,"rgba(192,56,40,0.25)"];
  return `<span style="background:${bg};color:${fg};border:0.5px solid ${bd};border-radius:3px;font-size:10px;padding:1px 7px;line-height:1.6">${up?"↑":"↓"} ${Math.abs(d)}</span>`;
}

function statCell(col, row, label, val, unit, prevVal, hib) {
  const br = col < 2 ? `border-right:0.5px solid ${C.panel};` : "";
  const bb = row < 1 ? `border-bottom:0.5px solid ${C.panel};` : "";
  return `<div style="padding:16px 14px;${br}${bb}">
    <div style="font-size:9px;color:${C.faint};letter-spacing:0.12em;text-transform:uppercase;margin-bottom:8px;font-family:${F}">${label}</div>
    <div style="font-size:22px;font-weight:500;color:${C.carbon};letter-spacing:-0.02em;line-height:1">${val ?? "—"}<span style="font-size:11px;color:${C.faint};margin-left:3px;font-weight:400">${unit}</span></div>
    <div style="margin-top:8px">${trendBadge(val, prevVal, hib)}</div>
  </div>`;
}

// ── State ─────────────────────────────────────────────────────────────
// Example default: 'ALL'. The sample data is static, so a relative window like
// '3M' (today minus 3 months) would eventually go empty. In a live vault with
// ongoing entries, '3M' is the natural default.
let currentRange = 'ALL';
let listShown = 10;

// ── Range filter ──────────────────────────────────────────────────────
// Use native JS Date for month rollback (avoids Luxon version drift)
function filterByRange(arr, range) {
  if (range === 'ALL') return arr;
  const months = range === '1M' ? 1 : 3;
  const cutoff = new Date();
  cutoff.setMonth(cutoff.getMonth() - months);
  return arr.filter(p => p.date && p.date.toJSDate() >= cutoff);
}

// ── Line chart (x-axis distributed by actual date) ─────────────────────────────
function lineChart(filteredArr, getVal, label, color) {
  const vals = filteredArr.map(getVal).filter(v => v != null);
  if (vals.length < 2) return "";

  const W=480, H=72, PL=4, PR=52, PT=6, PB=18;

  // x-coord: proportional to actual date within [tMin, tMax]
  const tMin = filteredArr[0].date.toMillis();
  const tMax = filteredArr[filteredArr.length-1].date.toMillis();
  const tRange = tMax - tMin || 1;
  const cx = p => PL + ((p.date.toMillis() - tMin) / tRange) * (W - PL - PR);

  const mn = Math.min(...vals), mx = Math.max(...vals), rng = mx - mn || 1;
  const cy = v => PT + (1 - (v - mn) / rng) * (H - PT - PB);
  const data = filteredArr.map(getVal);

  // Line: break on null
  let segs = [], seg = [];
  for (let i = 0; i < filteredArr.length; i++) {
    const v = data[i];
    if (v != null) seg.push([cx(filteredArr[i]), cy(v)]);
    else if (seg.length) { segs.push(seg); seg = []; }
  }
  if (seg.length) segs.push(seg);

  const lines = segs.map(s =>
    `<polyline points="${s.map(([x,y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')}" fill="none" stroke="${color}" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>`
  ).join('');

  // Mark the last non-null point with a dot
  const lastI = data.map((v,i) => v!=null?i:null).filter(i=>i!=null).pop();
  const dot = lastI != null
    ? `<circle cx="${cx(filteredArr[lastI]).toFixed(1)}" cy="${cy(data[lastI]).toFixed(1)}" r="3" fill="${color}" stroke="${C.cream}" stroke-width="1.5"/>`
    : '';

  const grid = [.25,.5,.75].map(t => {
    const gy = (PT + (1-t)*(H-PT-PB)).toFixed(1);
    return `<line x1="${PL}" y1="${gy}" x2="${W-PR}" y2="${gy}" stroke="${C.panel}" stroke-width="0.5"/>`;
  }).join('');

  // x-axis labels: ~5 evenly-spaced points from actual data
  const tc = Math.min(5, filteredArr.length);
  const ticks = Array.from({length: tc}, (_, i) => Math.round(i * (filteredArr.length-1) / (tc-1)))
    .map(i => `<text x="${cx(filteredArr[i]).toFixed(1)}" y="${H-3}" text-anchor="middle" fill="${C.faint}" style="font-size:8px">${filteredArr[i].date.toFormat('MM/dd')}</text>`)
    .join('');

  const ylabels = `
    <text x="${W-PR+8}" y="${PT+4}" fill="${C.muted}" style="font-size:9px">${mx}</text>
    <text x="${W-PR+8}" y="${H-PB}" fill="${C.muted}" style="font-size:9px">${mn}</text>`;

  return `<div style="padding:14px 16px 10px;border-top:0.5px solid ${C.panel}">
    <div style="font-size:9px;color:${C.muted};letter-spacing:0.12em;text-transform:uppercase;margin-bottom:8px;font-family:${F}">${label}</div>
    <svg viewBox="0 0 ${W} ${H}" style="width:100%;display:block;overflow:visible">
      ${grid}${lines}${dot}${ylabels}${ticks}
    </svg>
  </div>`;
}

// ── Render: chart area ────────────────────────────────────────────────────
function renderCharts(container, filtered) {
  container.innerHTML = '';
  if (filtered.length < 2) {
    container.innerHTML = `<div style="padding:20px 16px;font-size:11px;color:${C.faint};font-family:${F}">Not enough data in this range</div>`;
    return;
  }
  container.innerHTML =
    lineChart(filtered, p => p.weight_kg      ?? null, "Weight  kg",      C.mid)       +
    lineChart(filtered, p => p.body_fat_pct   ?? null, "Body fat  %",     C.vermilion) +
    lineChart(filtered, p => calcFatKg(p),              "Fat  kg",         C.vermilion) +
    lineChart(filtered, p => p.muscle_pct     ?? null, "Muscle  %",       C.viridian)  +
    lineChart(filtered, p => calcMuscleKg(p),           "Muscle  kg",      C.viridian)  +
    lineChart(filtered, p => p.metabolism_cal ?? null, "Metabolism  cal", C.cobalt);
}

// ── Render: record list ──────────────────────────────────────────────────
function renderList(container) {
  container.innerHTML = '';
  const reversed = [...allArr].reverse();
  const rows = reversed.slice(0, listShown);
  const hasMore = listShown < allArr.length;

  const th = label =>
    `<th style="padding:8px 10px;text-align:left;font-size:9px;color:${C.faint};letter-spacing:0.10em;text-transform:uppercase;border-bottom:0.5px solid ${C.panel};font-weight:400;white-space:nowrap">${label}</th>`;

  const td = (v, isLast) => {
    const border = isLast ? 'none' : `0.5px solid ${C.panel}`;
    const content = v != null ? v : `<span style="color:${C.faint}">—</span>`;
    return `<td style="padding:7px 10px;border-bottom:${border};color:${C.mid};font-size:11px;font-family:${F}">${content}</td>`;
  };

  const fmt = (v, dec=1) => v != null ? (typeof v === 'number' ? v.toFixed(dec) : v) : null;

  const tableRows = rows.map((p, idx) => {
    const isLast = idx === rows.length - 1 && !hasMore;
    return `<tr>
      ${td(p.date?.toFormat('yyyy-MM-dd'), isLast)}
      ${td(fmt(p.weight_kg), isLast)}
      ${td(fmt(p.body_fat_pct), isLast)}
      ${td(fmt(p.muscle_pct), isLast)}
      ${td(fmt(calcFatKg(p), 2), isLast)}
      ${td(fmt(calcMuscleKg(p), 2), isLast)}
    </tr>`;
  }).join('');

  const showMoreHtml = hasMore
    ? `<div style="padding:10px 16px;border-top:0.5px solid ${C.panel};text-align:center">
        <button id="body-show-more" style="all:unset;font-size:9px;letter-spacing:0.12em;color:${C.muted};cursor:pointer;font-family:${F};text-transform:uppercase">SHOW MORE</button>
       </div>`
    : '';

  container.innerHTML = `
    <div style="border-top:1px solid ${C.panel}">
      <div style="padding:11px 16px 8px;font-size:9px;color:${C.faint};letter-spacing:0.12em;text-transform:uppercase;font-family:${F}">ALL RECORDS</div>
      <table style="width:100%;border-collapse:collapse">
        <thead><tr>
          ${th('Date')}${th('Weight kg')}${th('Body Fat %')}${th('Muscle %')}${th('Fat kg')}${th('Muscle kg')}
        </tr></thead>
        <tbody>${tableRows}</tbody>
      </table>
      ${showMoreHtml}
    </div>`;

  const moreBtn = container.querySelector('#body-show-more');
  if (moreBtn) {
    moreBtn.onmouseenter = () => moreBtn.style.color = C.carbon;
    moreBtn.onmouseleave = () => moreBtn.style.color = C.muted;
    moreBtn.onclick = () => { listShown += 10; renderList(container); };
  }
}

// ── DOM ───────────────────────────────────────────────────────────────
// LOG button
const btnBar = dv.el("div","");
btnBar.style.cssText = `font-family:${F};margin-bottom:20px`;
const logBtn = btnBar.createEl("button",{text:"LOG  BODY"});
logBtn.style.cssText = `all:unset;box-sizing:border-box;padding:9px 20px;border:1px solid ${C.carbon};font-size:11px;letter-spacing:0.14em;color:${C.carbon};cursor:pointer;font-family:${F}`;
logBtn.onmouseenter = () => { logBtn.style.background=C.carbon; logBtn.style.color=C.cream; };
logBtn.onmouseleave = () => { logBtn.style.background="transparent"; logBtn.style.color=C.carbon; };
logBtn.onclick = () => trigger("Body");

// Card
const d0   = allArr[0].date?.toFormat("yyyy-MM-dd") ?? "";
const dEnd = last.date?.toFormat("yyyy-MM-dd") ?? "";

const card = dv.el("div","");
card.style.cssText = `font-family:${F};border:0.5px solid ${C.panel};border-radius:4px;overflow:hidden`;

// Header
const hdr = card.createEl("div");
hdr.style.cssText = `display:flex;align-items:center;padding:11px 16px;border-left:3px solid ${C.carbon};border-bottom:0.5px solid ${C.panel}`;
hdr.createEl("span",{text:"BODY MEASUREMENT"}).style.cssText =
  `flex:1;font-size:10px;letter-spacing:0.14em;color:${C.mid};font-weight:400;font-family:${F}`;
const recEl = hdr.createEl("span");
recEl.style.cssText = `font-size:9px;color:${C.faint};font-family:${F}`;
recEl.textContent = `${allArr.length} records · ${d0} – ${dEnd}`;

// Stats — always shows the latest two records (independent of range filter)
const statsGrid = card.createEl("div");
statsGrid.style.cssText = `display:grid;grid-template-columns:repeat(3,1fr)`;
statsGrid.innerHTML =
  statCell(0,0,"Weight",     last.weight_kg,      "kg",  prev?.weight_kg,      false) +
  statCell(1,0,"Body Fat",   last.body_fat_pct,   "%",   prev?.body_fat_pct,   false) +
  statCell(2,0,"Fat",        calcFatKg(last),     "kg",  calcFatKg(prev),      false) +
  statCell(0,1,"Muscle",     last.muscle_pct,     "%",   prev?.muscle_pct,     true)  +
  statCell(1,1,"Muscle",     calcMuscleKg(last),  "kg",  calcMuscleKg(prev),  true)  +
  statCell(2,1,"Metabolism", last.metabolism_cal, "cal", prev?.metabolism_cal, true);

// Range buttons
const rangeBar = card.createEl("div");
rangeBar.style.cssText = `display:flex;border-top:0.5px solid ${C.panel};border-bottom:0.5px solid ${C.panel}`;

const rangeBtns = {};
['1M','3M','ALL'].forEach((r, i) => {
  const btn = rangeBar.createEl("button", {text: r});
  btn.style.cssText = `all:unset;box-sizing:border-box;padding:7px 16px;font-size:9px;letter-spacing:0.12em;cursor:pointer;font-family:${F};border-right:${i<2?`0.5px solid ${C.panel}`:'none'}`;
  rangeBtns[r] = btn;
  btn.onclick = () => {
    currentRange = r;
    updateRangeBtns();
    renderCharts(chartArea, filterByRange(allArr, currentRange));
  };
});

function updateRangeBtns() {
  Object.entries(rangeBtns).forEach(([r, btn]) => {
    btn.style.background = r === currentRange ? C.carbon : 'transparent';
    btn.style.color      = r === currentRange ? C.cream  : C.muted;
  });
}
updateRangeBtns();

// Chart area + list area
const chartArea = card.createEl("div");
const listArea  = card.createEl("div");

renderCharts(chartArea, filterByRange(allArr, currentRange));
renderList(listArea);

})();
```
