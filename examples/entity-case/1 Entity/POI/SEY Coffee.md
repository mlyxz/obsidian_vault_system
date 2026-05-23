---
category: POI
subtype: "Coffee"
vibe: "Roastery"
country: "[[United States]]"
city: "[[New York]]"
featured: "⭐️FEATURED"
---
> [!question] Why is SEY so famous?
>- 2019 *Food & Wine* "Best Coffee Shop in America" — the endorsement that pushed it from specialty circles into the wider public eye
- Strictly light-roast — single-origin traceable beans only, almost no dark-roast espresso. Tastes closer to fruit tea than coffee
 - Design language: raw concrete, light wood, signature white-box packaging
- Every pour-over and espresso comes with a small glass of sparkling water (palate cleanser)
- Transparent supply chain — purchase prices and farm details published for every bean, strong fair-trade stance (expensive for sure)

# Mentioned In
---
<!-- The dataviewjs block below is the engine that auto-collects every mention of this entity from your diary. You don't need to read the code to use the system — see docs/entity_lifelog_reference.md if you want to tweak how it renders. -->
```dataviewjs
const name = dv.current().file.name;
const pages = dv.pages('-"Templates"')
  .where(p => p.file.outlinks.some(l => l.path === dv.current().file.path));
for (let page of pages.array()) {
  const raw = await dv.io.load(page.file.path);
  const lines = raw.split('\n');
  let inFM = false, hits = [];
  lines.forEach((line, i) => {
    if (i === 0 && line.trim() === '---') { inFM = true; return; }
    if (inFM && line.trim() === '---') { inFM = false; return; }
    if (inFM || !line.includes('[[' + name)) return;
    const prev = (i > 0 ? lines[i-1] : '').trim();
    const curr = line.trim();
    const next = (i < lines.length-1 ? lines[i+1] : '').trim();
    const parts = [];
    if (prev && !prev.startsWith('---') && !prev.startsWith('#')) parts.push(prev);
    parts.push(curr);
    if (next && !next.startsWith('---') && !next.startsWith('#') && !next.startsWith('```')) parts.push(next);
    hits.push(parts.join('\n> '));
  });
  if (hits.length) { dv.header(4, page.file.link); hits.forEach(h => dv.paragraph('> ' + h)); }
}
```


---
> [!question] Who else sits at this tier?
> 
> - Onyx Coffee Lab (Arkansas) — USBC champion machine, visually maximalist
> - Proud Mary (Portland / Austin) — Australian roots, specializes in rare competition-grade beans
> - Dayglow (Los Angeles) — the strongest "curator" model in the US
> - Cat & Cloud (Santa Cruz) — anti-elitist, warm and approachable
> - George Howell (Boston) — the godfather, ultra-precise and scientific
> - SEY stands out for being extreme — others hedge for the mass market (sweetened lattes etc.), SEY barely compromises