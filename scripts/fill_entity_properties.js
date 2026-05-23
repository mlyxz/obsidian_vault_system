/**
 * QuickAdd Macro: Fill Entity Properties
 * Scene 2: Run on an existing empty entity note to fill in its properties.
 * Detects entity type from folder path, then collects fields interactively,
 * writes frontmatter to the current file, and moves it to the correct folder.
 */

const FOLDERS = {
  POI:        "1 Entity/POI",
  ORG:        "1 Entity/ORG",
  Person:     "1 Entity/Person",
  Media:      "1 Entity/Media",
  Experience: "1 Entity/Experience",
  Gear:       "1 Entity/Gear",
  Country:    "1 Entity/Country",
  City:       "1 Entity/City",
  Project:    "1 Entity/Project",
  Concept:    "1 Entity/Concept",
  APP:        "1 Entity/APP",
  Drug:       "1 Entity/Drug",
};

const POI_SUBTYPES = [
  { label: "Restaurant", extras: { cuisine: ["Chinese","Japanese","Korean","Thai","Vietnamese","Italian","French","American","Mexican","Indian","Ethiopian","Peruvian"] } },
  { label: "Coffee",     extras: { vibe:    ["Champion","WFH-friendly","Roastery","Signature","Neighborhood"] } },
  { label: "Bakery" },
  { label: "Grocery" },
  { label: "Coworking" },
  { label: "Gym" },
  { label: "Bar" },
  { label: "Hospital" },
  { label: "Shop" },
  { label: "Museum" },
  { label: "Venue" },
  { label: "Pet" },
];

// Reuse the same Mentioned In block
const MENTIONED_IN = `
# Mentioned In
---
\`\`\`dataviewjs
const name = dv.current().file.name;
const pages = dv.pages('-"7 System/Templates"')
  .where(p => p.file.outlinks.some(l => l.path === dv.current().file.path));
for (let page of pages.array()) {
  const raw = await dv.io.load(page.file.path);
  const lines = raw.split('\\n');
  let inFM = false, hits = [], fmHits = [];
  lines.forEach((line, i) => {
    if (i === 0 && line.trim() === '---') { inFM = true; return; }
    if (inFM && line.trim() === '---') { inFM = false; return; }
    if (inFM) { if (line.includes('[[' + name)) fmHits.push(line.trim()); return; }
    if (!line.includes('[[' + name)) return;
    const prev = (i > 0 ? lines[i-1] : '').trim();
    const curr = line.trim();
    const next = (i < lines.length-1 ? lines[i+1] : '').trim();
    const parts = [];
    if (prev && !prev.startsWith('---') && !prev.startsWith('#')) parts.push(prev);
    parts.push(curr);
    if (next && !next.startsWith('---') && !next.startsWith('#') && !next.startsWith('\\\`\\\`\\\`')) parts.push(next);
    hits.push(parts.join('\\n> '));
  });
  if (fmHits.length || hits.length) { dv.header(4, page.file.link); fmHits.forEach(h => dv.paragraph('> ' + h)); hits.forEach(h => dv.paragraph('> ' + h)); }
}
\`\`\`
`;

const MEDICAL_RECORDS = `
# Medical Records
---
\`\`\`dataviewjs
const pages = dv.pages('"2 Life/Lifelog/Pet Medical"')
  .where(p => p.file.outlinks.some(l => l.path === dv.current().file.path))
  .sort(p => p.when, 'desc');
if (!pages.length) { dv.el("p", "No medical records found."); }
else {
  pages.forEach(r => {
    const date = r.when ? String(r.when).substring(0, 10) : "—";
    const complaint = r.chief_complaint ? " — " + r.chief_complaint : "";
    dv.paragraph("- " + r.file.link + " · " + date + complaint);
  });
}
\`\`\`
`;

const GEAR_MAINTENANCE = `
# Maintenance History
---
\`\`\`dataviewjs
const gearName = dv.current().file.name;
const records = dv.pages('"2 Life/Lifelog/Housework"')
  .where(p => p.subtype === "GearMaintenance" && String(p.what || "").includes(gearName))
  .sort(p => p.when, 'desc');
if (!records.length) { dv.el("p", "No maintenance records yet."); }
else { records.forEach(r => dv.paragraph(String(r.when).substring(0,10) + " — " + r.file.link)); }
\`\`\`
`;

async function ensureFolder(app, path) {
  if (!app.vault.getAbstractFileByPath(path)) await app.vault.createFolder(path);
}

// Extra field (cuisine / vibe): fixed options list + "Add new" for custom input
async function askExtraField(api, opts) {
  const display = [...opts, "✚ Add new...", "— skip"];
  const values  = [...opts, "__new__",     null];
  const choice = await api.suggester(display, values);
  if (choice === undefined) return undefined;
  if (choice !== "__new__") return choice;
  const input = await api.inputPrompt("Custom value:");
  if (input === undefined) return undefined;
  return input.trim() || null;
}

// Smart entity input: fuzzy-searchable list via api.suggester + "Add new" option
// autoFm: if provided, auto-create a stub file when a new name is entered
async function askEntityInput(api, app, folderPath, promptLabel, optional, autoFm) {
  const files = app.vault.getFiles()
    .filter(f => f.path.startsWith(folderPath + "/"))
    .map(f => f.basename)
    .sort();

  if (!files.length) {
    const input = await api.inputPrompt(promptLabel);
    if (input === undefined) return null;
    const q = input.trim();
    if (q && autoFm) {
      const fp = folderPath + "/" + q + ".md";
      if (!app.vault.getAbstractFileByPath(fp)) {
        await ensureFolder(app, folderPath);
        await app.vault.create(fp, "---\n" + autoFm + "\n---\n");
      }
    }
    return q || (optional ? "" : null);
  }

  const displayOpts = [...files, "✚ Add new..."];
  const valueOpts   = [...files, "__new__"];
  if (optional) {
    displayOpts.push("— Skip");
    valueOpts.push("");
  }

  const choice = await api.suggester(displayOpts, valueOpts, promptLabel);
  if (choice === undefined) return null;
  if (choice !== "__new__") return choice;

  const input = await api.inputPrompt(promptLabel);
  if (input === undefined) return null;
  const q = input.trim();
  if (q && autoFm) {
    const fp = folderPath + "/" + q + ".md";
    if (!app.vault.getAbstractFileByPath(fp)) {
      await ensureFolder(app, folderPath);
      await app.vault.create(fp, "---\n" + autoFm + "\n---\n");
    }
  }
  return q || (optional ? "" : null);
}

async function askTopics(api, app) {
  const selected = [];
  while (true) {
    const existing = app.vault.getFiles()
      .filter(f => f.path.startsWith(FOLDERS.Concept + "/"))
      .map(f => f.basename)
      .sort()
      .filter(f => !selected.includes(f));
    const doneLabel = selected.length ? "→ Done" : "→ Skip (no topic)";
    const display = [doneLabel, ...existing, "✚ Add new..."];
    const values  = [null,      ...existing, "__new__"];
    const choice = await api.suggester(display, values);
    if (choice === undefined) return null;
    if (choice === null) break;
    let name = choice;
    if (choice === "__new__") {
      const input = await api.inputPrompt("📌 New topic:");
      if (input === undefined) return null;
      name = input.trim();
      if (!name) continue;
    }
    if (!selected.includes(name)) {
      selected.push(name);
      const fp = FOLDERS.Concept + "/" + name + ".md";
      if (!app.vault.getAbstractFileByPath(fp)) {
        await ensureFolder(app, FOLDERS.Concept);
        await app.vault.create(fp, "---\ncategory: Concept\n---\n");
      }
    }
  }
  return selected;
}

async function askPOIs(api, app) {
  const selected = [];
  while (true) {
    const existing = app.vault.getFiles()
      .filter(f => f.path.startsWith(FOLDERS.POI + "/"))
      .map(f => f.basename)
      .sort()
      .filter(f => !selected.includes(f));
    const doneLabel = selected.length ? "→ Done" : "→ Skip (no POI)";
    const display = [doneLabel, ...existing, "✚ Add new..."];
    const values  = [null,      ...existing, "__new__"];
    const choice = await api.suggester(display, values);
    if (choice === undefined) return null;
    if (choice === null) break;
    let name = choice;
    if (choice === "__new__") {
      const input = await api.inputPrompt("📍 New POI name:");
      if (input === undefined) return null;
      name = input.trim();
      if (!name) continue;
    }
    if (!selected.includes(name)) {
      selected.push(name);
      const fp = FOLDERS.POI + "/" + name + ".md";
      if (!app.vault.getAbstractFileByPath(fp)) {
        await ensureFolder(app, FOLDERS.POI);
        await app.vault.create(fp, "---\ncategory: POI\n---\n");
      }
    }
  }
  return selected;
}

async function askRelated(api, app) {
  const selected = [];
  while (true) {
    const existing = app.vault.getFiles()
      .filter(f => f.path.startsWith(FOLDERS.Concept + "/"))
      .map(f => f.basename)
      .sort()
      .filter(f => !selected.includes(f));
    const doneLabel = selected.length ? "→ Done" : "→ Skip (no related)";
    const display = [doneLabel, ...existing, "✚ Add new..."];
    const values  = [null,      ...existing, "__new__"];
    const choice = await api.suggester(display, values);
    if (choice === undefined) return null;
    if (choice === null) break;
    let name = choice;
    if (choice === "__new__") {
      const input = await api.inputPrompt("💡 New concept:");
      if (input === undefined) return null;
      name = input.trim();
      if (!name) continue;
    }
    if (!selected.includes(name)) {
      selected.push(name);
      const fp = FOLDERS.Concept + "/" + name + ".md";
      if (!app.vault.getAbstractFileByPath(fp)) {
        await ensureFolder(app, FOLDERS.Concept);
        await app.vault.create(fp, "---\ncategory: Concept\n---\n");
      }
    }
  }
  return selected;
}

async function askCreators(api, app) {
  const selected = [];
  while (true) {
    const existing = app.vault.getFiles()
      .filter(f => f.path.startsWith(FOLDERS.Person + "/"))
      .map(f => f.basename)
      .sort()
      .filter(f => !selected.includes(f));
    const doneLabel = selected.length ? "→ Done" : "→ Skip (no creator)";
    const display = [doneLabel, ...existing, "✚ Add new..."];
    const values  = [null,      ...existing, "__new__"];
    const choice = await api.suggester(display, values);
    if (choice === undefined) return null;
    if (choice === null) break;
    let name = choice;
    if (choice === "__new__") {
      const input = await api.inputPrompt("✍️ New creator:");
      if (input === undefined) return null;
      name = input.trim();
      if (!name) continue;
    }
    if (!selected.includes(name)) {
      selected.push(name);
      const fp = FOLDERS.Person + "/" + name + ".md";
      if (!app.vault.getAbstractFileByPath(fp)) {
        await ensureFolder(app, FOLDERS.Person);
        await app.vault.create(fp, "---\ncategory: Person\n---\n");
      }
    }
  }
  return selected;
}

async function askCountry(api, app, optional) {
  const n = await askEntityInput(api, app, FOLDERS.Country, optional ? "🌍 Country (optional):" : "🌍 Country:", optional);
  if (n === null) return null;
  if (!n) return "";
  const fp = FOLDERS.Country + "/" + n + ".md";
  if (!app.vault.getAbstractFileByPath(fp)) {
    await ensureFolder(app, FOLDERS.Country);
    await app.vault.create(fp, "---\ncategory: Country\n---\n");
  }
  return "[[" + n + "]]";
}

async function askCityWithCountry(api, app, optional) {
  const cityName = await askEntityInput(api, app, FOLDERS.City, "🏙 City:", optional);
  if (cityName === null) return null;
  if (!cityName) return { cityLink: "", countryLink: "" };

  const cityPath = FOLDERS.City + "/" + cityName + ".md";
  const meta = app.metadataCache.getCache(cityPath);
  let countryLink = meta?.frontmatter?.country || "";

  if (!countryLink) {
    const countryName = await askEntityInput(api, app, FOLDERS.Country, "🌍 Country (for " + cityName + "):", false);
    if (countryName === null) return null;
    const countryPath = FOLDERS.Country + "/" + countryName + ".md";
    if (!app.vault.getAbstractFileByPath(countryPath)) {
      await ensureFolder(app, FOLDERS.Country);
      await app.vault.create(countryPath, "---\ncategory: Country\n---\n");
    }
    countryLink = "[[" + countryName + "]]";
    const cityFile = app.vault.getAbstractFileByPath(cityPath);
    if (cityFile) {
      const raw = await app.vault.read(cityFile);
      const updated = raw.replace(/^---\n([\s\S]*?)\n---/, (_, fm) =>
        '---\n' + fm + '\ncountry: "' + countryLink + '"\n---'
      );
      await app.vault.modify(cityFile, updated);
    } else {
      await ensureFolder(app, FOLDERS.City);
      await app.vault.create(cityPath, '---\ncategory: City\ncountry: "' + countryLink + '"\n---\n');
    }
  }

  return { cityLink: "[[" + cityName + "]]", countryLink };
}

module.exports = async (params) => {
  const { quickAddApi: api, app } = params;
  const today = new Date().toISOString().split("T")[0];

  const activeFile = app.workspace.getActiveFile();
  if (!activeFile) { new Notice("No file open."); return; }

  const entityName = activeFile.basename;
  const currentPath = activeFile.path;

  // Auto-detect entity type from folder
  let entityType = null;
  for (const [type, folder] of Object.entries(FOLDERS)) {
    if (currentPath.startsWith(folder + "/") || currentPath.startsWith(folder + "\\")) {
      entityType = type;
      break;
    }
  }
  // If can't detect (file in root or unknown folder), ask
  if (!entityType || !["POI","ORG","Person","Media","Experience","Gear","Project","Concept","APP","Drug"].includes(entityType)) {
    entityType = await api.suggester(
      ["📍 POI","🏢 ORG","👤 Person","📚 Media","🎭 Experience","🎒 Gear","📁 Project","💡 Concept","📱 APP","💊 Drug"],
      ["POI","ORG","Person","Media","Experience","Gear","Project","Concept","APP","Drug"]
    );
    if (!entityType) return;
  }

  let fm = "";
  let bodyBlock = MENTIONED_IN;

  if (entityType === "POI") {
    const labels = POI_SUBTYPES.map(s => s.label);
    const subtype = await api.suggester(labels, labels);
    if (subtype === undefined) return;
    const stCfg = POI_SUBTYPES.find(s => s.label === subtype);
    const extraLines = [];
    if (stCfg && stCfg.extras) {
      for (const [field, opts] of Object.entries(stCfg.extras)) {
        const val = await askExtraField(api, opts);
        if (val === undefined) return;
        if (val !== null) extraLines.push(field + ": \"" + val + "\"");
      }
    }
    const loc = await askCityWithCountry(api, app, true);
    if (loc === null) return;
    const featured = await api.suggester(["⭐️FEATURED","◾️NORMAL","🚫BAD"],["⭐️FEATURED","◾️NORMAL","🚫BAD"]);
    if (featured === undefined) return;
    fm = "category: POI\nsubtype: \"" + subtype + "\"\n";
    extraLines.forEach(l => { fm += l + "\n"; });
    fm += "country: \"" + loc.countryLink + "\"\ncity: \"" + loc.cityLink + "\"\nfeatured: \"" + featured + "\"";

  } else if (entityType === "ORG") {
    const subtype = await api.suggester(["Business","Government","NGO","Education"],["Business","Government","NGO","Education"]);
    if (subtype === undefined) return;
    const country = await askCountry(api, app, true);
    if (country === null) return;
    const pois = await askPOIs(api, app);
    if (pois === null) return;
    const poiFm = pois.length === 0
      ? "poi: []"
      : pois.length === 1
        ? "poi: \"[[" + pois[0] + "]]\""
        : "poi:\n" + pois.map(p => "  - \"[[" + p + "]]\"").join("\n");
    fm = "category: ORG\nsubtype: \"" + subtype + "\"\ncountry: \"" + country + "\"\n" + poiFm;

  } else if (entityType === "Person") {
    const country = await askCountry(api, app, true);
    if (country === null) return;
    fm = "category: Person\ncountry: \"" + country + "\"";

  } else if (entityType === "Media") {
    const subtype = await api.suggester(["Book","Movie","TV","Game","Podcast","Article","Documentary"],["Book","Movie","TV","Game","Podcast","Article","Documentary"]);
    if (subtype === undefined) return;
    let platformLink = "";
    if (subtype === "TV" || subtype === "Documentary" || subtype === "Game") {
      const platformInput = await askEntityInput(api, app, FOLDERS.ORG, "📺 Platform:", true, "category: ORG");
      if (platformInput === null) return;
      platformLink = platformInput ? "\"[[" + platformInput + "]]\"" : "\"\"";
    }
    let creatorFm = "";
    if (subtype === "TV" || subtype === "Movie" || subtype === "Game") {
      const creators = await askCreators(api, app);
      if (creators === null) return;
      creatorFm = creators.length === 0
        ? "creator: []"
        : creators.length === 1
          ? "creator: \"[[" + creators[0] + "]]\""
          : "creator:\n" + creators.map(c => "  - \"[[" + c + "]]\"").join("\n");
    } else {
      const creator = await askEntityInput(api, app, FOLDERS.Person, "✍️ Creator:", true, "category: Person");
      if (creator === null) return;
      creatorFm = "creator: " + (creator ? "\"[[" + creator + "]]\"" : "\"\"");
    }
    const country = await askCountry(api, app, true);
    if (country === null) return;
    const topics = await askTopics(api, app);
    if (topics === null) return;
    const status = await api.suggester(["✅DONE","❌DROPPED","🟡IN-PROGRESS","💜WISHLIST"],["✅DONE","❌DROPPED","🟡IN-PROGRESS","💜WISHLIST"]);
    if (status === undefined) return;
    const featured = await api.suggester(["⭐️FEATURED","◾️NORMAL","🚫BAD"],["⭐️FEATURED","◾️NORMAL","🚫BAD"]);
    if (featured === undefined) return;
    const topicFm = topics.length === 0
      ? "topic: []"
      : topics.length === 1
        ? "topic: \"[[" + topics[0] + "]]\""
        : "topic:\n" + topics.map(t => "  - \"[[" + t + "]]\"").join("\n");
    fm = "category: Media\nsubtype: \"" + subtype + "\"\n" + (subtype === "TV" || subtype === "Game" ? "platform: " + platformLink + "\n" : "") + creatorFm + "\ncountry: \"" + country + "\"\n" + topicFm + "\nstatus: \"" + status + "\"\nfeatured: \"" + featured + "\"";

  } else if (entityType === "Experience") {
    const subtype = await api.suggester(["Outdoor","Exhibition","Crafting","Training","Pop-up","Performance","Race"],["Outdoor","Exhibition","Crafting","Training","Pop-up","Performance","Race"]);
    if (subtype === undefined) return;
    const startDate = await api.inputPrompt("📅 Start date:", "YYYY-MM-DD", today);
    if (startDate === undefined) return;
    const endDate = await api.inputPrompt("📅 End date (Enter = same day):", "YYYY-MM-DD");
    if (endDate === undefined) return;
    const venueInput = await askEntityInput(api, app, FOLDERS.POI, "📍 Venue:", true, "category: POI");
    if (venueInput === null) return;
    const orgInput = await askEntityInput(api, app, FOLDERS.ORG, "🏢 ORG:", true, "category: ORG");
    if (orgInput === null) return;
    const loc = await askCityWithCountry(api, app, true);
    if (loc === null) return;
    const status = await api.suggester(["✅DONE","💜WISHLIST"],["✅DONE","💜WISHLIST"]);
    if (status === undefined) return;
    const venueLink = venueInput ? "\"[[" + venueInput + "]]\"" : "\"\"";
    const orgLink = orgInput ? "\"[[" + orgInput + "]]\"" : "\"\"";
    fm = "category: Experience\nsubtype: \"" + subtype + "\"\nstart_date: \"" + (startDate.trim()||today) + "\"\nend_date: \"" + (endDate.trim()||startDate.trim()||today) + "\"\nvenue: " + venueLink + "\nORG: " + orgLink + "\ncountry: \"" + loc.countryLink + "\"\ncity: \"" + loc.cityLink + "\"\nstatus: \"" + status + "\"";

  } else if (entityType === "Gear") {
    const subtype = await api.suggester(["Coffee","Outdoor","Digital"],["Coffee","Outdoor","Digital"]);
    if (subtype === undefined) return;
    const brandInput = await askEntityInput(api, app, FOLDERS.ORG, "🏷 Brand:", true, "category: ORG");
    if (brandInput === null) return;
    const price = await api.inputPrompt("💰 Price (optional):");
    if (price === undefined) return;
    const currency = await api.suggester(["CNY","USD","TWD","JPY","HKD","EUR"],["CNY","USD","TWD","JPY","HKD","EUR"]);
    if (currency === undefined) return;
    const status = await api.suggester(["✅ACTIVE","💜WISHLIST","🔘UNUSED","⛔️SOLD"],["✅ACTIVE","💜WISHLIST","🔘UNUSED","⛔️SOLD"]);
    if (status === undefined) return;
    const brandLink = brandInput ? "\"[[" + brandInput + "]]\"" : "\"\"";
    fm = "category: Gear\nsubtype: \"" + subtype + "\"\nbrand: " + brandLink + "\nprice: " + (price.trim()||"null") + "\ncurrency: \"" + currency + "\"\nstatus: \"" + status + "\"";
    bodyBlock = GEAR_MAINTENANCE + "\n" + MENTIONED_IN;

  } else if (entityType === "Project") {
    const subtype = await api.suggester(["Life Admin","Learning","Deliverable","Family"],["Life Admin","Learning","Deliverable","Family"]);
    if (subtype === undefined) return;
    const startDate = await api.inputPrompt("📅 Start date:", "YYYY-MM-DD", today);
    if (startDate === undefined) return;
    const endDate = await api.inputPrompt("📅 End date (optional):", "YYYY-MM-DD");
    if (endDate === undefined) return;
    const status = await api.suggester(["✅COMPLETED","❌ON_HOLD","🟡ACTIVE","💡IDEA"],["✅COMPLETED","❌ON_HOLD","🟡ACTIVE","💡IDEA"]);
    if (status === undefined) return;
    fm = "category: Project\nsubtype: \"" + subtype + "\"\nstart_date: \"" + (startDate.trim()||today) + "\"\nend_date: \"" + (endDate.trim()||"") + "\"\nstatus: \"" + status + "\"";

  } else if (entityType === "Concept") {
    const related = await askRelated(api, app);
    if (related === null) return;
    const relatedFm = related.length === 0
      ? "related: []"
      : related.length === 1
        ? "related: \"[[" + related[0] + "]]\""
        : "related:\n" + related.map(r => "  - \"[[" + r + "]]\"").join("\n");
    fm = "category: Concept\n" + relatedFm;

  } else if (entityType === "APP") {
    const APP_SUBTYPES     = ["Knowledge","Health","Finance","Logistics","Life","Career","Game","Productivity"];
    const APP_LICENSE      = ["Subscription","Lifetime","Free","Open Source"];
    const APP_CURRENCIES   = ["CNY","USD","TWD","JPY","HKD","EUR"];
    const APP_STATUSES     = ["✅ACTIVE","💜WISHLIST","🔘EXPIRED","🔘UNUSED"];
    const APP_FEATURED     = ["⭐️FEATURED","◾️NORMAL","🚫BAD"];

    const subtype = await api.suggester(APP_SUBTYPES, APP_SUBTYPES);
    if (subtype === undefined) return;

    const licenseType = await api.suggester(APP_LICENSE, APP_LICENSE);
    if (licenseType === undefined) return;

    const startDate = await api.inputPrompt("📅 Start date:", "YYYY-MM-DD", today);
    if (startDate === undefined) return;

    const status = await api.suggester(APP_STATUSES, APP_STATUSES);
    if (status === undefined) return;

    const featured = await api.suggester(APP_FEATURED, APP_FEATURED);
    if (featured === undefined) return;

    fm = "category: APP\n";
    fm += "subtype: \"" + subtype + "\"\n";
    fm += "license_type: \"" + licenseType + "\"\n";

    if (licenseType === "Lifetime") {
      const price = await api.inputPrompt("💰 Price:");
      if (price === undefined) return;
      const currency = await api.suggester(APP_CURRENCIES, APP_CURRENCIES);
      if (currency === undefined) return;
      fm += "price: " + (price.trim() || "null") + "\n";
      fm += "currency: \"" + currency + "\"\n";
    } else if (licenseType === "Subscription") {
      const annualPrice = await api.inputPrompt("💰 Annual price:");
      if (annualPrice === undefined) return;
      const currency = await api.suggester(APP_CURRENCIES, APP_CURRENCIES);
      if (currency === undefined) return;
      fm += "annual_price: " + (annualPrice.trim() || "null") + "\n";
      fm += "currency: \"" + currency + "\"\n";
    }

    fm += "start_date: \"" + (startDate.trim() || today) + "\"\n";
    fm += "status: \"" + status + "\"\n";
    fm += "featured: \"" + featured + "\"";

  } else if (entityType === "Drug") {
    const aliases = await api.inputPrompt("🏷  Aliases / other names (optional):");
    if (aliases === undefined) return;
    const purpose = await api.inputPrompt("💊 Purpose (what it treats, optional):");
    if (purpose === undefined) return;
    const alert = await api.inputPrompt("⚠️ Alert (side effects / interactions, optional):");
    if (alert === undefined) return;

    fm = 'category: Drug\n';
    fm += 'aliases: "' + (aliases.trim() || "") + '"\n';
    fm += 'purpose: "' + (purpose.trim() || "") + '"\n';
    fm += 'alert: "' + (alert.trim() || "") + '"';
    bodyBlock = null; // determined after reading file
  }

  // Preserve any existing body content (after frontmatter) and keep it at the top
  const existingRaw = await app.vault.read(activeFile);
  const fmMatch = existingRaw.match(/^---\n[\s\S]*?\n---\n?/);
  let existingBody = "";
  if (fmMatch) {
    existingBody = existingRaw.slice(fmMatch[0].length).trim();
  } else {
    existingBody = existingRaw.trim();
  }

  // Resolve Drug bodyBlock: skip if # Medical Records already present
  if (bodyBlock === null) {
    bodyBlock = existingBody.includes("# Medical Records") ? "" : MEDICAL_RECORDS;
  }

  // Write frontmatter + existing content (top) + standard body blocks
  const newContent = "---\n" + fm + "\n---\n" +
    (existingBody ? existingBody + "\n\n" : "") +
    bodyBlock;
  await app.vault.modify(activeFile, newContent);

  // Move to correct Properties folder if not already there
  const targetFolder = FOLDERS[entityType];
  const targetPath   = targetFolder + "/" + entityName + ".md";
  if (activeFile.path !== targetPath) {
    try {
      await ensureFolder(app, targetFolder);
      await app.fileManager.renameFile(activeFile, targetPath);
      new Notice("✅ Filled & moved to " + targetFolder);
    } catch (e) {
      new Notice("✅ Filled. Please move to " + targetFolder + " manually.");
    }
  } else {
    new Notice("✅ Properties filled: " + entityName);
  }
};
