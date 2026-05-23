/**
 * QuickAdd Macro: Log Event (Lifelog)
 * Tracks: Pet Grooming / Housework / Body Measurement / Coffee Bean
 *
 * Called from HOME PAGE action bar (window.__logTarget pre-set) or directly.
 * Each entry creates one dated note in the correct Source Data folder.
 */

// ═══════════════════════════════════════════════════════════════
//  ✏️ EDIT THIS SECTION — no coding needed
// ═══════════════════════════════════════════════════════════════

const CONFIG = {

  pet: {
    folder: "2 Life/Lifelog/Pet Grooming",
    // Grooming service types:
    what: ["Bath", "Haircutting", "Nail trim", "Ear cleaning", "Full groom"],
    // POI options for "where" (will become [[wikilink]]). Add new salons here:
    locations: ["Salon A", "Salon B", "Home"],
    currencies: ["USD", "CNY", "TWD", "JPY", "HKD", "EUR"],
  },

  housework: {
    folder: "2 Life/Lifelog/Housework",
    // ── Laundry sub-items:
    laundry: ["Bedding", "Heavy", "Pet"],
    // ── DeepClean sub-items:
    deepclean: ["Deep Dusting", "Kitchen", "Bathroom"],
    // GearMaintenance: will show existing Gear entities from Properties/Gear/
  },

  body: {
    folder: "2 Life/Lifelog/Body Measurement",
  },

  coffee: {
    folder: "2 Life/Lifelog/Coffee Beans",
    subtype: ["SOE", "Blend"],
    roast_level: ["Light", "Medium-light", "Medium", "Dark"],
    process: ["Washed", "Natural", "Honey", "Anaerobic", "Other"],
    featured: ["⭐️FEATURED", "◾️NORMAL", "🚫BAD"],
  },

  medical: {
    folder: "2 Life/Lifelog/Pet Medical",
    dept: ["Digestive", "Joints", "Respiratory", "Dermatology", "Dental", "Checkup", "Vaccine"],
    currencies: ["USD", "CNY", "TWD", "JPY", "HKD", "EUR"],
    claim_status: ["TBD", "Submitted", "Reimbursed", "N/A"],
  },

};

// ═══════════════════════════════════════════════════════════════
//  🚫 DON'T EDIT BELOW THIS LINE
// ═══════════════════════════════════════════════════════════════

module.exports = async (params) => {
  const { quickAddApi: api, app } = params;
  const today = new Date().toISOString().split("T")[0];

  // Check if called from action bar (window.__logTarget pre-set → skip menu)
  let logType = (typeof window !== "undefined" && window.__logTarget) || null;
  if (typeof window !== "undefined") window.__logTarget = null;

  if (!logType) {
    logType = await api.suggester(
      ["🐾 Pet Grooming", "🏠 Housework", "⚖️ Body Measurement", "☕ Coffee Bean", "🏥 Pet Medical"],
      ["Pet",             "Housework",    "Body",                 "Coffee",         "Medical"]
    );
    if (!logType) return;
  }

  let folder, filename, frontmatter;

  // ── Pet Grooming ─────────────────────────────────────────────
  if (logType === "Pet") {
    const what = await api.suggester(CONFIG.pet.what, CONFIG.pet.what);
    if (what === undefined) return;

    const locLabel = await api.suggester(
      [...CONFIG.pet.locations, "Other (type name)"],
      [...CONFIG.pet.locations, "__other__"]
    );
    if (locLabel === undefined) return;

    let whereName = locLabel;
    if (locLabel === "__other__") {
      const custom = await api.inputPrompt("📍 Location name:");
      if (!custom || !custom.trim()) return;
      whereName = custom.trim();
    }
    const where = (whereName !== "Home") ? ("[[" + whereName + "]]") : "Home";

    // Auto-create POI entity for salon if it doesn't exist yet
    if (whereName !== "Home") {
      const poiPath = "1 Entity/POI/" + whereName + ".md";
      if (!app.vault.getAbstractFileByPath(poiPath)) {
        const poiFolder = app.vault.getAbstractFileByPath("1 Entity/POI");
        if (!poiFolder) await app.vault.createFolder("1 Entity/POI");
        await app.vault.create(poiPath, "---\ncategory: POI\nsubtype: \"\"\ncountry: \"\"\ncity: \"\"\nfeatured: \"◾️NORMAL\"\n---\n");
      }
    }

    const price = await api.inputPrompt("💰 Price (leave blank if none):");
    if (price === undefined) return;
    const currency = await api.suggester(CONFIG.pet.currencies, CONFIG.pet.currencies);
    if (currency === undefined) return;
    const note = await api.inputPrompt("📝 Note (optional):");
    if (note === undefined) return;

    folder   = CONFIG.pet.folder;
    filename = "Pet Grooming " + today;
    frontmatter = [
      'when: "' + today + '"',
      'where: "' + where + '"',
      'what: "' + what + '"',
      'price: ' + (price.trim() || "null"),
      'currency: "' + currency + '"',
      'note: "' + (note.trim() || "") + '"',
    ];

  // ── Housework ──────────────────────────────────────────────────
  } else if (logType === "Housework") {
    const subtype = await api.suggester(
      ["🫧 Laundry", "🧹 DeepClean", "🔧 GearMaintenance"],
      ["Laundry",    "DeepClean",    "GearMaintenance"]
    );
    if (subtype === undefined) return;

    let whatValue = "";
    let filenamePrefix = subtype;

    if (subtype === "Laundry") {
      const done = await multiSelect(api, CONFIG.housework.laundry);
      if (done === null) return;
      whatValue = done.length ? ("what:\n" + done.map(w => "  - " + w).join("\n")) : "what: []";
      filenamePrefix = "Housework Laundry";

    } else if (subtype === "DeepClean") {
      const done = await multiSelect(api, CONFIG.housework.deepclean);
      if (done === null) return;
      whatValue = done.length ? ("what:\n" + done.map(w => "  - " + w).join("\n")) : "what: []";
      filenamePrefix = "Housework Cleaning";

    } else if (subtype === "GearMaintenance") {
      // List existing Gear entities
      const gearFiles = app.vault.getFiles()
        .filter(f => f.path.startsWith("1 Entity/Gear/"))
        .map(f => f.basename)
        .sort();

      let gearName;
      if (gearFiles.length) {
        const choice = await api.suggester(
          [...gearFiles, "— Type manually"],
          [...gearFiles, "__manual__"]
        );
        if (choice === undefined) return;
        if (choice === "__manual__") {
          const manual = await api.inputPrompt("🔧 Gear name:");
          if (!manual || !manual.trim()) return;
          gearName = manual.trim();
        } else {
          gearName = choice;
        }
      } else {
        const manual = await api.inputPrompt("🔧 Gear name (no Gear entities found):");
        if (!manual || !manual.trim()) return;
        gearName = manual.trim();
      }
      whatValue = 'what: "[[' + gearName + ']]"';
      filenamePrefix = "Housework GearMaintenance";
    }

    folder   = CONFIG.housework.folder;
    filename = filenamePrefix + " " + today;
    frontmatter = [
      'when: "' + today + '"',
      "subtype: " + subtype,
      whatValue,
    ];

  // ── Body Measurement ───────────────────────────────────────────
  } else if (logType === "Body") {
    const weight     = await api.inputPrompt("⚖️  Weight (kg):");
    if (weight === undefined) return;
    const bodyFat    = await api.inputPrompt("🔵 Body fat (%):");
    if (bodyFat === undefined) return;
    const muscle     = await api.inputPrompt("💪 Muscle (%):");
    if (muscle === undefined) return;
    const metabolism = await api.inputPrompt("🔥 Metabolism (cal):");
    if (metabolism === undefined) return;

    const wNum = parseFloat(weight);
    const mNum = parseFloat(muscle);
    const fNum = parseFloat(bodyFat);
    const muscleKg = (!isNaN(wNum) && !isNaN(mNum)) ? (wNum * mNum / 100).toFixed(2) : "null";
    const fatKg    = (!isNaN(wNum) && !isNaN(fNum)) ? (wNum * fNum / 100).toFixed(2) : "null";

    folder   = CONFIG.body.folder;
    filename = "Body Measurement " + today;
    frontmatter = [
      'date: ' + today,
      'weight_kg: '      + (weight.trim()     || "null"),
      'body_fat_pct: '   + (bodyFat.trim()    || "null"),
      'fat_kg: '         + fatKg,
      'muscle_pct: '     + (muscle.trim()     || "null"),
      'muscle_kg: '      + muscleKg,
      'metabolism_cal: ' + (metabolism.trim() || "null"),
    ];

  // ── Coffee Bean ────────────────────────────────────────────────
  } else if (logType === "Coffee") {
    const subtype = await api.suggester(CONFIG.coffee.subtype, CONFIG.coffee.subtype);
    if (subtype === undefined) return;

    // Roaster — list existing ORG entities
    const orgFiles = app.vault.getFiles()
      .filter(f => f.path.startsWith("1 Entity/ORG/"))
      .map(f => f.basename)
      .sort();

    let roasterName;
    if (orgFiles.length) {
      const choice = await api.suggester(
        [...orgFiles, "— Type manually"],
        [...orgFiles, "__manual__"]
      );
      if (choice === undefined) return;
      if (choice === "__manual__") {
        const manual = await api.inputPrompt("☕ Roaster name:");
        if (!manual || !manual.trim()) return;
        roasterName = manual.trim();
      } else {
        roasterName = choice;
      }
    } else {
      const manual = await api.inputPrompt("☕ Roaster name:");
      if (!manual || !manual.trim()) return;
      roasterName = manual.trim();
    }

    const roastLevel  = await api.suggester(CONFIG.coffee.roast_level, CONFIG.coffee.roast_level);
    if (roastLevel === undefined) return;

    const dateOpened = await api.inputPrompt("📅 Date opened (YYYY-MM-DD):");
    if (dateOpened === undefined) return;

    const dateFinished = await api.inputPrompt("📅 Date finished (YYYY-MM-DD, leave blank if still open):");
    if (dateFinished === undefined) return;

    const featured = await api.suggester(CONFIG.coffee.featured, CONFIG.coffee.featured);
    if (featured === undefined) return;

    const fmParts = [
      'category: Coffee Bean',
      'subtype: "' + subtype + '"',
    ];

    if (subtype === "SOE") {
      // Origin — list country entities
      const countryFiles = app.vault.getFiles()
        .filter(f => f.path.startsWith("1 Entity/Country/"))
        .map(f => f.basename)
        .sort();

      let originName;
      if (countryFiles.length) {
        const choice = await api.suggester(
          [...countryFiles, "— Type manually"],
          [...countryFiles, "__manual__"]
        );
        if (choice === undefined) return;
        if (choice === "__manual__") {
          const manual = await api.inputPrompt("🌍 Origin country:");
          if (!manual || !manual.trim()) return;
          originName = manual.trim();
        } else {
          originName = choice;
        }
      } else {
        const manual = await api.inputPrompt("🌍 Origin country:");
        if (!manual || !manual.trim()) return;
        originName = manual.trim();
      }

      const process = await api.suggester(CONFIG.coffee.process, CONFIG.coffee.process);
      if (process === undefined) return;

      fmParts.push('origin: "[[' + originName + ']]"');
      fmParts.push('process: "' + process + '"');
    }

    fmParts.push(
      'roaster: "[[' + roasterName + ']]"',
      'roast_level: "' + roastLevel + '"',
      'date_opened: "' + (dateOpened.trim() || today) + '"',
      'date_finished: "' + (dateFinished.trim() || "") + '"',
      'featured: "' + featured + '"',
    );

    folder   = CONFIG.coffee.folder;
    filename = "Coffee Bean " + today;
    frontmatter = fmParts;

  // ── Pet Medical ──────────────────────────────────────────────
  } else if (logType === "Medical") {
    const whenInput = await api.inputPrompt("📅 Date (YYYY-MM-DD):", today);
    if (whenInput === undefined) return;
    const dateStr = whenInput.trim() || today;

    const deptItems = await multiSelect(api, CONFIG.medical.dept);
    if (deptItems === null) return;
    const deptFm = deptItems.length === 0
      ? 'dept: []'
      : 'dept:\n' + deptItems.map(d => '  - ' + d).join('\n');

    const clinics = await multiSelectEntities(
      api, app, "1 Entity/POI", "📍 Clinic name:",
      'category: POI\nsubtype: "Hospital"\ncountry: ""\ncity: ""\nfeatured: "◾️NORMAL"'
    );
    if (clinics === null) return;

    const chiefComplaint = await api.inputPrompt("📋 Chief complaint (one sentence):");
    if (chiefComplaint === undefined) return;

    const diagnosis = await api.inputPrompt("🔍 Diagnosis:");
    if (diagnosis === undefined) return;

    const meds = await multiSelectEntities(
      api, app, "1 Entity/Drug", "💊 Medication name:",
      'category: Drug\naliases: ""\npurpose: ""\nalert: ""'
    );
    if (meds === null) return;

    const treatments = [];
    while (true) {
      const item = await api.inputPrompt("🩺 Treatment " + (treatments.length + 1) + " (blank to finish):");
      if (item === undefined) return;
      if (!item.trim()) break;
      treatments.push(item.trim());
    }
    const treatmentFm = treatments.length === 0
      ? 'treatment: []'
      : 'treatment:\n' + treatments.map(t => '  - "' + t + '"').join('\n');

    const nextVisit = await api.inputPrompt("📅 Next visit (YYYY-MM-DD, leave blank if none):");
    if (nextVisit === undefined) return;

    const price = await api.inputPrompt("💰 Price (leave blank if none):");
    if (price === undefined) return;

    let currency = "USD";
    if (price.trim()) {
      const cur = await api.suggester(CONFIG.medical.currencies, CONFIG.medical.currencies);
      if (cur === undefined) return;
      currency = cur;
    }

    const claimStatus = await api.suggester(CONFIG.medical.claim_status, CONFIG.medical.claim_status);
    if (claimStatus === undefined) return;

    let reimbursedVal = "null";
    if (claimStatus === "Reimbursed") {
      const reimbursedInput = await api.inputPrompt("💵 Reimbursed amount:");
      if (reimbursedInput === undefined) return;
      reimbursedVal = reimbursedInput.trim() || "null";
    }

    const clinicFm = clinics.length === 0
      ? 'clinic: ""'
      : clinics.length === 1
        ? 'clinic: "[[' + clinics[0] + ']]"'
        : 'clinic:\n' + clinics.map(c => '  - "[[' + c + ']]"').join('\n');

    const medsFm = meds.length === 0
      ? 'medications: []'
      : meds.length === 1
        ? 'medications: "[[' + meds[0] + ']]"'
        : 'medications:\n' + meds.map(m => '  - "[[' + m + ']]"').join('\n');

    folder   = CONFIG.medical.folder;
    filename = "Pet Medical " + dateStr;
    frontmatter = [
      'type: Pet Medical',
      'when: "' + dateStr + '"',
      deptFm,
      clinicFm,
      'chief_complaint: "' + (chiefComplaint.trim() || "") + '"',
      'diagnosis: "' + (diagnosis.trim() || "") + '"',
      medsFm,
      treatmentFm,
      'next_visit: "' + (nextVisit.trim() || "") + '"',
      'price: ' + (price.trim() || "null"),
      'currency: ' + currency,
      'claim_status: ' + claimStatus,
      'reimbursed: ' + reimbursedVal,
    ];
  }

  // ── Write file ─────────────────────────────────────────────────
  const filePath = getUniquePath(app, folder, filename);
  const fmLines  = Array.isArray(frontmatter) ? frontmatter : [frontmatter];
  const content  = "---\n" + fmLines.join("\n") + "\n---\n";

  if (!app.vault.getAbstractFileByPath(folder)) {
    await app.vault.createFolder(folder);
  }
  await app.vault.create(filePath, content);
  new Notice("✅ Logged: " + filename);
};

// ── Helpers ────────────────────────────────────────────────────

// Multi-select from entity folder with auto-create stub
async function multiSelectEntities(api, app, folderPath, promptLabel, autoFm) {
  const selected = [];
  while (true) {
    const existing = app.vault.getFiles()
      .filter(f => f.path.startsWith(folderPath + "/"))
      .map(f => f.basename)
      .sort()
      .filter(f => !selected.includes(f));
    const doneLabel = selected.length ? "→ Done" : "→ Skip (none)";
    const display = [doneLabel, ...existing, "✚ Add new..."];
    const values  = [null,      ...existing, "__new__"];
    const choice = await api.suggester(display, values);
    if (choice === undefined) return null;
    if (choice === null) break;
    let name = choice;
    if (choice === "__new__") {
      const input = await api.inputPrompt(promptLabel);
      if (input === undefined) return null;
      name = input.trim();
      if (!name) continue;
    }
    if (!selected.includes(name)) {
      selected.push(name);
      const fp = folderPath + "/" + name + ".md";
      if (!app.vault.getAbstractFileByPath(fp)) {
        if (!app.vault.getAbstractFileByPath(folderPath)) {
          await app.vault.createFolder(folderPath);
        }
        await app.vault.create(fp, "---\n" + autoFm + "\n---\n");
      }
    }
  }
  return selected;
}

// Multi-select with toggle UX ("→ Done" to confirm, ESC to cancel)
async function multiSelect(api, options) {
  const selected = new Set();
  while (true) {
    const labels = ["→ Done", ...options.map(o => (selected.has(o) ? "✅  " : "○   ") + o)];
    const values = [null, ...options];
    const choice = await api.suggester(labels, values);
    if (choice === undefined) return null;   // ESC = cancel
    if (choice === null) break;              // "→ Done"
    if (selected.has(choice)) selected.delete(choice);
    else selected.add(choice);
  }
  return [...selected];
}

// Adds -2, -3 suffix if a file for today already exists
function getUniquePath(app, folder, base) {
  let path = folder + "/" + base + ".md";
  let n = 2;
  while (app.vault.getAbstractFileByPath(path)) {
    path = folder + "/" + base + "-" + n + ".md";
    n++;
  }
  return path;
}
