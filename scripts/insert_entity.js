/**
 * QuickAdd Macro: Insert Entity
 * Scene 1: Creates entity note + inserts [[wikilink]] at cursor
 * Supported: POI / ORG / Person / Media / Experience / Gear
 */

// ═══════════════════════════════════════════════════════════════
//  ✏️ EDIT THIS SECTION — no coding needed
// ═══════════════════════════════════════════════════════════════

const CONFIG = {

  folders: {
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
  },

  // ── POI ─────────────────────────────────────────────────────
  POI: {
    // Add { label: "Name" } for a plain subtype.
    // Add { label: "Name", extras: { field: ["opt1","opt2"] } } for conditional follow-up.
    subtypes: [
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
    ],
    featured: ["⭐️FEATURED", "◾️NORMAL", "🚫BAD"],
  },

  // ── ORG ─────────────────────────────────────────────────────
  ORG: {
    subtypes: ["Business", "Government", "NGO", "Education"],
  },

  // ── Media ────────────────────────────────────────────────────
  Media: {
    subtypes: ["Book", "Movie", "TV", "Game", "Podcast", "Article", "Documentary"],
    statuses: ["✅DONE", "❌DROPPED", "🟡IN-PROGRESS", "💜WISHLIST"],
    featured: ["⭐️FEATURED", "◾️NORMAL", "🚫BAD"],
  },

  // ── Experience ───────────────────────────────────────────────
  Experience: {
    subtypes: ["Outdoor", "Exhibition", "Crafting", "Training", "Pop-up", "Performance", "Race"],
    statuses: ["✅DONE", "💜WISHLIST"],
  },

  // ── Gear ─────────────────────────────────────────────────────
  Gear: {
    subtypes:   ["Coffee", "Outdoor", "Digital"],
    currencies: ["CNY", "USD", "TWD", "JPY", "HKD", "EUR"],
    statuses:   ["✅ACTIVE", "💜WISHLIST", "🔘UNUSED", "⛔️SOLD"],
  },

  // ── Project ──────────────────────────────────────────────────
  Project: {
    subtypes: ["Life Admin", "Learning", "Deliverable", "Family"],
    statuses: ["✅COMPLETED", "❌ON_HOLD", "🟡ACTIVE", "💡IDEA"],
  },

  // ── Concept ──────────────────────────────────────────────────
  Concept: {},

  // ── APP ──────────────────────────────────────────────────────
  APP: {
    subtypes:     ["Knowledge", "Health", "Finance", "Logistics", "Life", "Career", "Game", "Productivity"],
    licenseTypes: ["Subscription", "Lifetime", "Free", "Open Source"],
    currencies:   ["CNY", "USD", "TWD", "JPY", "HKD", "EUR"],
    statuses:     ["✅ACTIVE", "💜WISHLIST", "🔘EXPIRED", "🔘UNUSED"],
    featured:     ["⭐️FEATURED", "◾️NORMAL", "🚫BAD"],
  },

  // ── Drug ─────────────────────────────────────────────────────
  Drug: {},

};

// ═══════════════════════════════════════════════════════════════
//  🚫 DON'T EDIT BELOW THIS LINE
// ═══════════════════════════════════════════════════════════════

// "Mentioned In" dataviewjs block — shared by all entity types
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

// Drug-specific: Medical Records block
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

// Gear-specific: Maintenance History block
const GEAR_MAINTENANCE = `
# Maintenance History
---
\`\`\`dataviewjs
const gearName = dv.current().file.name;
const records = dv.pages('"2 Life/Lifelog/Housework"')
  .where(p => p.subtype === "GearMaintenance" && String(p.what || "").includes(gearName))
  .sort(p => p.when, 'desc');
if (!records.length) { dv.el("p", "No maintenance records yet."); }
else {
  const C = { fog:"#e0ddd6", stone:"#8a8a85", charcoal:"#3d3d3a" };
  const root = dv.el("div","");
  root.style.cssText = "font-family:'Inter',-apple-system,sans-serif";
  records.forEach(r => {
    const row = root.createEl("div");
    row.style.cssText = "display:flex;align-items:center;padding:8px 0;border-bottom:0.5px solid "+C.fog;
    const d = row.createEl("span",{text: r.when ? String(r.when).substring(0,10) : "—"});
    d.style.cssText = "font-size:12px;color:"+C.stone+";min-width:100px";
    const lnk = row.createEl("span");
    dv.paragraph(r.file.link, {container: lnk, app});
    lnk.style.cssText = "font-size:12px;color:"+C.charcoal;
  });
}
\`\`\`
`;

// ── Helpers ────────────────────────────────────────────────────

async function ensureFolder(app, folderPath) {
  if (!app.vault.getAbstractFileByPath(folderPath)) {
    await app.vault.createFolder(folderPath);
  }
}

async function ensureEntity(app, folderPath, name, frontmatter) {
  const filePath = folderPath + "/" + name + ".md";
  if (!app.vault.getAbstractFileByPath(filePath)) {
    await ensureFolder(app, folderPath);
    await app.vault.create(filePath, "---\n" + frontmatter + "\n---\n");
  }
  return filePath;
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
    if (q && autoFm) await ensureEntity(app, folderPath, q, autoFm);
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
  if (q && autoFm) await ensureEntity(app, folderPath, q, autoFm);
  return q || (optional ? "" : null);
}

// Prompt for country; auto-create Country file
async function askCountry(api, app, folders, optional) {
  const name = await askEntityInput(api, app, folders.Country, "🌍 Country:", optional);
  if (name === null) return null;
  if (!name) return "";
  await ensureEntity(app, folders.Country, name, "category: Country");
  return "[[" + name + "]]";
}

// Prompt for topics (multi-select); auto-create Topic files
async function askTopics(api, app, folders) {
  const selected = [];
  while (true) {
    const existing = app.vault.getFiles()
      .filter(f => f.path.startsWith(folders.Concept + "/"))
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
      await ensureEntity(app, folders.Concept, name, "category: Concept");
    }
  }
  return selected;
}

// Prompt for POIs (multi-select); auto-create POI stub files
async function askPOIs(api, app, folders) {
  const selected = [];
  while (true) {
    const existing = app.vault.getFiles()
      .filter(f => f.path.startsWith(folders.POI + "/"))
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
      await ensureEntity(app, folders.POI, name, "category: POI");
    }
  }
  return selected;
}

// Prompt for related concepts (multi-select); auto-create Concept files
async function askRelated(api, app, folders) {
  const selected = [];
  while (true) {
    const existing = app.vault.getFiles()
      .filter(f => f.path.startsWith(folders.Concept + "/"))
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
      await ensureEntity(app, folders.Concept, name, "category: Concept");
    }
  }
  return selected;
}

// Prompt for creators (multi-select); auto-create Person files
async function askCreators(api, app, folders) {
  const selected = [];
  while (true) {
    const existing = app.vault.getFiles()
      .filter(f => f.path.startsWith(folders.Person + "/"))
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
      await ensureEntity(app, folders.Person, name, "category: Person");
    }
  }
  return selected;
}

// Prompt for city; auto-derive country from City file; prompt for country if missing
async function askCityWithCountry(api, app, folders, optional) {
  const cityName = await askEntityInput(api, app, folders.City, "🏙 City:", optional);
  if (cityName === null) return null;
  if (!cityName) return { cityLink: "", countryLink: "" };

  const cityPath = folders.City + "/" + cityName + ".md";
  const meta = app.metadataCache.getCache(cityPath);
  let countryLink = meta?.frontmatter?.country || "";

  if (!countryLink) {
    const countryName = await askEntityInput(api, app, folders.Country, "🌍 Country (for " + cityName + "):", false);
    if (countryName === null) return null;
    await ensureEntity(app, folders.Country, countryName, "category: Country");
    countryLink = "[[" + countryName + "]]";
    const cityFile = app.vault.getAbstractFileByPath(cityPath);
    if (cityFile) {
      const raw = await app.vault.read(cityFile);
      const updated = raw.replace(/^---\n([\s\S]*?)\n---/, (_, fm) =>
        '---\n' + fm + '\ncountry: "' + countryLink + '"\n---'
      );
      await app.vault.modify(cityFile, updated);
    } else {
      await ensureEntity(app, folders.City, cityName, 'category: City\ncountry: "' + countryLink + '"');
    }
  }

  return { cityLink: "[[" + cityName + "]]", countryLink };
}

// ── Main ───────────────────────────────────────────────────────

module.exports = async (params) => {
  const { quickAddApi: api, app } = params;
  const folders = CONFIG.folders;
  const activeEditor = app.workspace.activeEditor;
  const today = new Date().toISOString().split("T")[0];

  // Step 1: entity type
  const entityType = await api.suggester(
    ["📍 POI", "🏢 ORG", "👤 Person", "📚 Media", "🎭 Experience", "🎒 Gear", "📁 Project", "💡 Concept", "📱 APP", "💊 Drug"],
    ["POI",    "ORG",    "Person",    "Media",    "Experience",    "Gear",    "Project",    "Concept",    "APP",    "Drug"]
  );
  if (!entityType) return;

  // Step 2: name
  const name = await api.inputPrompt(entityType + " name:");
  if (!name || !name.trim()) return;
  const trimmedName = name.trim();
  const folder = folders[entityType];

  let fm = "";
  let bodyExtra = "";

  // Step 3: type-specific fields
  if (entityType === "POI") {
    const subtypeLabels = CONFIG.POI.subtypes.map(s => s.label);
    const subtype = await api.suggester(subtypeLabels, subtypeLabels);
    if (subtype === undefined) return;

    const subtypeCfg = CONFIG.POI.subtypes.find(s => s.label === subtype);
    const extraLines = [];
    if (subtypeCfg && subtypeCfg.extras) {
      for (const [field, opts] of Object.entries(subtypeCfg.extras)) {
        const val = await askExtraField(api, opts);
        if (val === undefined) return;
        if (val !== null) extraLines.push(field + ": \"" + val + "\"");
      }
    }

    const loc = await askCityWithCountry(api, app, folders, true);
    if (loc === null) return;

    const featured = await api.suggester(CONFIG.POI.featured, CONFIG.POI.featured);
    if (featured === undefined) return;

    fm = "category: POI\n";
    fm += "subtype: \"" + subtype + "\"\n";
    extraLines.forEach(l => { fm += l + "\n"; });
    fm += "country: \"" + loc.countryLink + "\"\n";
    fm += "city: \"" + loc.cityLink + "\"\n";
    fm += "featured: \"" + featured + "\"";
    bodyExtra = MENTIONED_IN;

  } else if (entityType === "ORG") {
    const subtype = await api.suggester(CONFIG.ORG.subtypes, CONFIG.ORG.subtypes);
    if (subtype === undefined) return;

    const country = await askCountry(api, app, folders, true);
    if (country === null) return;

    const pois = await askPOIs(api, app, folders);
    if (pois === null) return;

    const poiFm = pois.length === 0
      ? "poi: []"
      : pois.length === 1
        ? "poi: \"[[" + pois[0] + "]]\""
        : "poi:\n" + pois.map(p => "  - \"[[" + p + "]]\"").join("\n");

    fm = "category: ORG\n";
    fm += "subtype: \"" + subtype + "\"\n";
    fm += "country: \"" + country + "\"\n";
    fm += poiFm;
    bodyExtra = MENTIONED_IN;

  } else if (entityType === "Person") {
    const country = await askCountry(api, app, folders, true);
    if (country === null) return;

    fm = "category: Person\n";
    fm += "country: \"" + country + "\"";
    bodyExtra = MENTIONED_IN;

  } else if (entityType === "Media") {
    const subtype = await api.suggester(CONFIG.Media.subtypes, CONFIG.Media.subtypes);
    if (subtype === undefined) return;

    let platformLink = "";
    if (subtype === "TV" || subtype === "Documentary" || subtype === "Game") {
      const platformInput = await askEntityInput(api, app, folders.ORG, "📺 Platform:", true, "category: ORG");
      if (platformInput === null) return;
      platformLink = platformInput ? "\"[[" + platformInput + "]]\"" : "\"\"";
    }

    let creatorFm = "";
    if (subtype === "TV" || subtype === "Movie" || subtype === "Game") {
      const creators = await askCreators(api, app, folders);
      if (creators === null) return;
      creatorFm = creators.length === 0
        ? "creator: []"
        : creators.length === 1
          ? "creator: \"[[" + creators[0] + "]]\""
          : "creator:\n" + creators.map(c => "  - \"[[" + c + "]]\"").join("\n");
    } else {
      const creator = await askEntityInput(api, app, folders.Person, "✍️ Creator:", true, "category: Person");
      if (creator === null) return;
      creatorFm = "creator: " + (creator ? "\"[[" + creator + "]]\"" : "\"\"");
    }

    const country = await askCountry(api, app, folders, true);
    if (country === null) return;

    const topics = await askTopics(api, app, folders);
    if (topics === null) return;

    const status = await api.suggester(CONFIG.Media.statuses, CONFIG.Media.statuses);
    if (status === undefined) return;

    const featured = await api.suggester(CONFIG.Media.featured, CONFIG.Media.featured);
    if (featured === undefined) return;

    const topicFm = topics.length === 0
      ? "topic: []"
      : topics.length === 1
        ? "topic: \"[[" + topics[0] + "]]\""
        : "topic:\n" + topics.map(t => "  - \"[[" + t + "]]\"").join("\n");

    fm = "category: Media\n";
    fm += "subtype: \"" + subtype + "\"\n";
    if (subtype === "TV" || subtype === "Game") fm += "platform: " + platformLink + "\n";
    fm += creatorFm + "\n";
    fm += "country: \"" + country + "\"\n";
    fm += topicFm + "\n";
    fm += "status: \"" + status + "\"\n";
    fm += "featured: \"" + featured + "\"";
    bodyExtra = MENTIONED_IN;

  } else if (entityType === "Experience") {
    const subtype = await api.suggester(CONFIG.Experience.subtypes, CONFIG.Experience.subtypes);
    if (subtype === undefined) return;

    const startDate = await api.inputPrompt("📅 Start date:", "YYYY-MM-DD", today);
    if (startDate === undefined) return;
    const endDate = await api.inputPrompt("📅 End date (Enter = same day):", "YYYY-MM-DD");
    if (endDate === undefined) return;

    const venueInput = await askEntityInput(api, app, folders.POI, "📍 Venue:", true, "category: POI");
    if (venueInput === null) return;
    const orgInput = await askEntityInput(api, app, folders.ORG, "🏢 ORG:", true, "category: ORG");
    if (orgInput === null) return;

    const loc = await askCityWithCountry(api, app, folders, true);
    if (loc === null) return;

    const status = await api.suggester(CONFIG.Experience.statuses, CONFIG.Experience.statuses);
    if (status === undefined) return;

    const venueLink = venueInput ? "\"[[" + venueInput + "]]\"" : "\"\"";
    const orgLink = orgInput ? "\"[[" + orgInput + "]]\"" : "\"\"";
    const end     = endDate.trim() || startDate.trim() || today;

    fm = "category: Experience\n";
    fm += "subtype: \"" + subtype + "\"\n";
    fm += "start_date: \"" + (startDate.trim() || today) + "\"\n";
    fm += "end_date: \"" + end + "\"\n";
    fm += "venue: " + venueLink + "\n";
    fm += "ORG: " + orgLink + "\n";
    fm += "country: \"" + loc.countryLink + "\"\n";
    fm += "city: \"" + loc.cityLink + "\"\n";
    fm += "status: \"" + status + "\"";
    bodyExtra = MENTIONED_IN;

  } else if (entityType === "Gear") {
    const subtype = await api.suggester(CONFIG.Gear.subtypes, CONFIG.Gear.subtypes);
    if (subtype === undefined) return;

    const brandInput = await askEntityInput(api, app, folders.ORG, "🏷 Brand:", true, "category: ORG");
    if (brandInput === null) return;
    const brandLink = brandInput ? "\"[[" + brandInput + "]]\"" : "\"\"";

    const price = await api.inputPrompt("💰 Price (number, optional):");
    if (price === undefined) return;
    const currency = await api.suggester(CONFIG.Gear.currencies, CONFIG.Gear.currencies);
    if (currency === undefined) return;

    const status = await api.suggester(CONFIG.Gear.statuses, CONFIG.Gear.statuses);
    if (status === undefined) return;

    fm = "category: Gear\n";
    fm += "subtype: \"" + subtype + "\"\n";
    fm += "brand: " + brandLink + "\n";
    fm += "price: " + (price.trim() || "null") + "\n";
    fm += "currency: \"" + currency + "\"\n";
    fm += "status: \"" + status + "\"";
    bodyExtra = GEAR_MAINTENANCE + "\n" + MENTIONED_IN;

  } else if (entityType === "Project") {
    const subtype = await api.suggester(CONFIG.Project.subtypes, CONFIG.Project.subtypes);
    if (subtype === undefined) return;

    const startDate = await api.inputPrompt("📅 Start date:", "YYYY-MM-DD", today);
    if (startDate === undefined) return;
    const endDate = await api.inputPrompt("📅 End date (optional):", "YYYY-MM-DD");
    if (endDate === undefined) return;

    const status = await api.suggester(CONFIG.Project.statuses, CONFIG.Project.statuses);
    if (status === undefined) return;

    fm = "category: Project\n";
    fm += "subtype: \"" + subtype + "\"\n";
    fm += "start_date: \"" + (startDate.trim() || today) + "\"\n";
    fm += "end_date: \"" + (endDate.trim() || "") + "\"\n";
    fm += "status: \"" + status + "\"";
    bodyExtra = MENTIONED_IN;

  } else if (entityType === "Concept") {
    const related = await askRelated(api, app, folders);
    if (related === null) return;

    const relatedFm = related.length === 0
      ? "related: []"
      : related.length === 1
        ? "related: \"[[" + related[0] + "]]\""
        : "related:\n" + related.map(r => "  - \"[[" + r + "]]\"").join("\n");

    fm = "category: Concept\n";
    fm += relatedFm;
    bodyExtra = MENTIONED_IN;

  } else if (entityType === "APP") {
    const subtype = await api.suggester(CONFIG.APP.subtypes, CONFIG.APP.subtypes);
    if (subtype === undefined) return;

    const licenseType = await api.suggester(CONFIG.APP.licenseTypes, CONFIG.APP.licenseTypes);
    if (licenseType === undefined) return;

    const startDate = await api.inputPrompt("📅 Start date:", "YYYY-MM-DD", today);
    if (startDate === undefined) return;

    const status = await api.suggester(CONFIG.APP.statuses, CONFIG.APP.statuses);
    if (status === undefined) return;

    const featured = await api.suggester(CONFIG.APP.featured, CONFIG.APP.featured);
    if (featured === undefined) return;

    fm = "category: APP\n";
    fm += "subtype: \"" + subtype + "\"\n";
    fm += "license_type: \"" + licenseType + "\"\n";

    if (licenseType === "Lifetime") {
      const price = await api.inputPrompt("💰 Price:");
      if (price === undefined) return;
      const currency = await api.suggester(CONFIG.APP.currencies, CONFIG.APP.currencies);
      if (currency === undefined) return;
      fm += "price: " + (price.trim() || "null") + "\n";
      fm += "currency: \"" + currency + "\"\n";
    } else if (licenseType === "Subscription") {
      const annualPrice = await api.inputPrompt("💰 Annual price:");
      if (annualPrice === undefined) return;
      const currency = await api.suggester(CONFIG.APP.currencies, CONFIG.APP.currencies);
      if (currency === undefined) return;
      fm += "annual_price: " + (annualPrice.trim() || "null") + "\n";
      fm += "currency: \"" + currency + "\"\n";
    }

    fm += "start_date: \"" + (startDate.trim() || today) + "\"\n";
    fm += "status: \"" + status + "\"\n";
    fm += "featured: \"" + featured + "\"";
    bodyExtra = MENTIONED_IN;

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
    bodyExtra = MEDICAL_RECORDS;
  }

  // Step 4: create entity note
  const filePath = folder + "/" + trimmedName + ".md";
  if (!app.vault.getAbstractFileByPath(filePath)) {
    await ensureFolder(app, folder);
    const content = "---\n" + fm + "\n---\n" + bodyExtra;
    await app.vault.create(filePath, content);
    new Notice("✅ Created: " + trimmedName);
  } else {
    new Notice("ℹ️ Already exists, inserting link: " + trimmedName);
  }

  // Step 5: insert [[wikilink]] at cursor
  if (activeEditor && activeEditor.editor) {
    activeEditor.editor.replaceSelection("[[" + trimmedName + "]]");
  } else {
    new Notice("Link: [[" + trimmedName + "]] — paste manually");
  }
};
