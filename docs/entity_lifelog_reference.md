# Entity & Lifelog Reference

> Complete field schema, naming rules, and structure for the two data systems in this vault.
> Scripts: [`../scripts/insert_entity.js`](../scripts/insert_entity.js) (Entity), [`../scripts/log_tracking.js`](../scripts/log_tracking.js) (Lifelog).
>
> This is the low-level reference. For the *why*, see [`2_entity_system.md`](2_entity_system.md) and [`3_lifelog_system.md`](3_lifelog_system.md).

---

# Part 1 — Entity System

- **Root folder**: `1 Entity/`
- **Created via**: the QuickAdd macro `insert_entity.js`
- **Filenames**: the entity's own name, no date prefix (e.g. `New York.md`)
- **File structure**: YAML frontmatter + body (body includes a `Mentioned In` DataviewJS block)

## Country

**Path**: `1 Entity/Country/`
**Purpose**: link target for other entities; no complex metadata.

```yaml
category: Country
```

## City

**Path**: `1 Entity/City/`
**Purpose**: city entities, auto-created during POI / Experience creation flows.

```yaml
category: City
country: "[[CountryName]]"
```

- `country` is linked when the city is created; if the city file already exists it's read automatically.

## POI (places)

**Path**: `1 Entity/POI/`

```yaml
category: POI
subtype: "Restaurant"          # see options below
# conditional fields (specific subtypes only):
cuisine: "Chinese"             # Restaurant only
vibe: "Champion"               # Coffee only
country: "[[CountryName]]"     # auto-read from city
city: "[[CityName]]"
featured: "⭐️FEATURED"
```

**subtype options**: `Restaurant` / `Coffee` / `Bakery` / `Grocery` / `Coworking` / `Gym` / `Bar` / `Hospital` / `Shop` / `Museum` / `Venue` / `Pet`

**conditional fields**:
- `Restaurant` → `cuisine`: Chinese / Japanese / Korean / Thai / Vietnamese / Italian / French / American / Mexican / Indian / Ethiopian / Peruvian
- `Coffee` → `vibe`: Champion / WFH-friendly / Roastery / Signature / Neighborhood

**featured options**: `⭐️FEATURED` / `◾️NORMAL` / `🚫BAD`

## ORG (organizations / brands)

**Path**: `1 Entity/ORG/`

```yaml
category: ORG
subtype: "Business"            # Business / Government / NGO / Education
country: "[[CountryName]]"     # optional
poi: "[[POIName]]"             # multi-value supported, see format below
```

**multi-value `poi` format**:
```yaml
poi:
  - "[[POI A]]"
  - "[[POI B]]"
```

## Person

**Path**: `1 Entity/Person/`

```yaml
category: Person
country: "[[CountryName]]"    # optional
```

## Media (works)

**Path**: `1 Entity/Media/`

```yaml
category: Media
subtype: "Book"               # see options below
platform: "[[ORGName]]"       # TV / Documentary / Game only
creator: "[[PersonName]]"     # single for Book/Podcast/Article; multi for TV/Movie/Game
country: "[[CountryName]]"     # optional
topic: "[[ConceptName]]"      # multi-value supported
status: "✅DONE"
featured: "⭐️FEATURED"
```

**subtype options**: `Book` / `Movie` / `TV` / `Game` / `Podcast` / `Article` / `Documentary`
**platform**: only for TV / Documentary / Game; links to an ORG
**status options**: `✅DONE` / `❌DROPPED` / `🟡IN-PROGRESS` / `💜WISHLIST`
**featured options**: `⭐️FEATURED` / `◾️NORMAL` / `🚫BAD`

## Experience (events / activities)

**Path**: `1 Entity/Experience/`

```yaml
category: Experience
subtype: "Outdoor"            # see options below
start_date: "YYYY-MM-DD"
end_date: "YYYY-MM-DD"        # same as start_date for single-day
venue: "[[POIName]]"          # optional
ORG: "[[ORGName]]"            # optional
country: "[[CountryName]]"    # auto-read from venue/ORG, else manual
city: "[[CityName]]"          # optional
status: "✅DONE"
```

**subtype options**: `Outdoor` / `Exhibition` / `Crafting` / `Training` / `Pop-up` / `Performance` / `Race`
**status options**: `✅DONE` / `💜WISHLIST`

## Gear (equipment / objects)

**Path**: `1 Entity/Gear/`

```yaml
category: Gear
subtype: "Coffee"             # Coffee / Outdoor / Digital
brand: "[[ORGName]]"          # optional
price: 99.99                  # number, null if unknown
currency: "USD"               # CNY / USD / TWD / JPY / HKD / EUR
status: "✅ACTIVE"
```

**status options**: `✅ACTIVE` / `💜WISHLIST` / `🔘UNUSED` / `⛔️SOLD`

**Special body block**: Gear files include a **Maintenance History** DataviewJS block that auto-aggregates Housework GearMaintenance entries.

## Project

**Path**: `1 Entity/Project/`

```yaml
category: Project
subtype: "Learning"           # Life Admin / Learning / Deliverable / Family
start_date: "YYYY-MM-DD"
end_date: "YYYY-MM-DD"        # optional
status: "🟡ACTIVE"
```

**status options**: `✅COMPLETED` / `❌ON_HOLD` / `🟡ACTIVE` / `💡IDEA`

## Concept (ideas / themes)

**Path**: `1 Entity/Concept/`

```yaml
category: Concept
related: "[[ConceptName]]"    # multi-value supported, optional
```

**multi-value `related` format**:
```yaml
related:
  - "[[Concept A]]"
  - "[[Concept B]]"
```

## APP (software)

**Path**: `1 Entity/APP/`

```yaml
category: APP
subtype: "Productivity"       # see options below
license_type: "Subscription"  # Subscription / Lifetime / Free / Open Source
# conditional fields (specific license_type only):
annual_price: 99.99           # Subscription only
price: 49.99                  # Lifetime only
currency: "USD"               # Subscription or Lifetime
start_date: "YYYY-MM-DD"
status: "✅ACTIVE"
featured: "⭐️FEATURED"
```

**subtype options**: `Knowledge` / `Health` / `Finance` / `Logistics` / `Life` / `Career` / `Game` / `Productivity`
**license_type conditional fields**:
- `Lifetime` → `price` + `currency`
- `Subscription` → `annual_price` + `currency`
- `Free` / `Open Source` → no price fields

**status options**: `✅ACTIVE` / `💜WISHLIST` / `🔘EXPIRED` / `🔘UNUSED`
**featured options**: `⭐️FEATURED` / `◾️NORMAL` / `🚫BAD`

## Drug (medications)

**Path**: `1 Entity/Drug/`
**Naming**: use the official English name for the file (e.g. `Gabapentin.md`). If a medication only has a name in another language, keep that as the filename.
**Alternate names**: put them in the `aliases` field.

```yaml
category: Drug
aliases: ""                   # alternate / other-language name, optional
purpose: ""                   # what it treats, optional
alert: ""                     # side effects / interactions, optional
```

**Special body block**: Drug files include a **Medical Records** DataviewJS block that auto-aggregates every Pet Medical entry that links to this drug in its `medications` field.

---

# Part 2 — Lifelog System

- **Root folder**: `2 Life/Lifelog/`
- **Created via**: the QuickAdd macro `log_tracking.js` (some types created manually)
- **File structure**: YAML frontmatter primarily; usually no body

## Body Measurement

**Path**: `2 Life/Lifelog/Body Measurement/`
**Filename**: `Body Measurement YYYY-MM-DD`

```yaml
date: YYYY-MM-DD
weight_kg: 55.4
body_fat_pct: 27.1
fat_kg: 15.01              # auto-calculated: weight × body_fat_pct / 100
muscle_pct: 31.2
muscle_kg: 17.28           # auto-calculated: weight × muscle_pct / 100
metabolism_cal: 1251
```

- `fat_kg` and `muscle_kg` are computed by the script — no manual entry.

## Coffee Beans

**Path**: `2 Life/Lifelog/Coffee Beans/`
**Filename**: `Coffee Bean YYYY-MM-DD`

```yaml
category: Coffee Bean
subtype: "SOE"               # SOE / Blend
# SOE-only fields:
origin: "[[CountryName]]"
process: "Washed"            # Washed / Natural / Honey / Anaerobic / Other
# common fields:
roaster: "[[ORGName]]"
roast_level: "Light"         # Light / Medium-light / Medium / Dark
date_opened: "YYYY-MM-DD"
date_finished: "YYYY-MM-DD"  # optional (not finished yet)
featured: "⭐️FEATURED"
```

**SOE conditional fields**: `origin` (links to Country) and `process` only appear for the SOE subtype.

## Housework

**Path**: `2 Life/Lifelog/Housework/`
**Three subtypes, different filenames**:

### Laundry
**Filename**: `Housework Laundry YYYY-MM-DD`
```yaml
when: "YYYY-MM-DD"
subtype: Laundry
what:
  - Bedding
  - Heavy
  - Pet
```
`what` is a multi-select list: `Bedding` / `Heavy` / `Pet`

### DeepClean
**Filename**: `Housework Cleaning YYYY-MM-DD`
```yaml
when: "YYYY-MM-DD"
subtype: DeepClean
what:
  - Kitchen
  - Bathroom
  - Deep Dusting
```
`what` is a multi-select list: `Deep Dusting` / `Kitchen` / `Bathroom`

### GearMaintenance
**Filename**: `Housework GearMaintenance YYYY-MM-DD`
```yaml
when: "YYYY-MM-DD"
subtype: GearMaintenance
what: "[[GearName]]"          # links to a file in 1 Entity/Gear/
```
This entry auto-appears in the linked Gear entity's Maintenance History block.

## Pet Grooming

**Path**: `2 Life/Lifelog/Pet Grooming/`
**Filename**: `Pet Grooming YYYY-MM-DD`

```yaml
when: "YYYY-MM-DD"
where: "[[POIName]]"          # or "Home" (plain string, no wikilink)
what: "Haircutting"           # Bath / Haircutting / Nail trim / Ear cleaning / Full groom
price: 115                    # number, null if none
currency: "USD"               # USD / CNY / TWD / JPY / HKD / EUR
note: ""                      # optional
```

## Pet Medical

**Path**: `2 Life/Lifelog/Pet Medical/`
**Filename**: `Pet Medical YYYY-MM-DD`
**Created via**: `log_tracking.js` → 🏥 Pet Medical, or manually

```yaml
type: Pet Medical
when: "YYYY-MM-DD"
dept:                         # see options below, multi-select
  - Digestive
clinic: "[[Animal Care Clinic]]"   # links to a POI, multi-value supported
chief_complaint: ""           # one-line summary of the complaint
diagnosis: ""                 # diagnosis conclusion
medications: "[[Gabapentin]]" # links to Drug entities, multi-value; [] if none
treatment:                    # procedures done at the clinic, plain text; [] if none
  - "X-ray"
next_visit: ""                # follow-up date, optional
price: null                   # number, null if none
currency: USD                 # USD / CNY / TWD / JPY / HKD / EUR
claim_status: TBD             # TBD / Submitted / Reimbursed / N/A
reimbursed: null              # number; only filled when claim_status = Reimbursed
```

**dept options** (multi-select): `Digestive` / `Joints` / `Respiratory` / `Dermatology` / `Dental` / `Checkup` / `Vaccine`

**`treatment`** is a plain-text list of procedures performed at the clinic (injections, exams, imaging) — distinct from `medications` (drugs taken home).

**Body structure**: raw symptom text goes into a `> **Symptoms**` blockquote; exam content into a `> **Findings**` blockquote; other attachments, callouts, PDFs preserved as-is.

## Insurance Claims (manual)

**Path**: `2 Life/Lifelog/Insurance Claims/`
**Filename**: the claim / EOB document number
**Created**: manually

```yaml
EOB: true
Total Billed: 1013.87
Paid Amount: 658.88
Medical Record: "[[corresponding medical record file]]"
```

A manually-maintained lifelog type — a reminder that the lifelog system isn't limited to the five scripted types. Any recurring record stream can become a lifelog folder.

---

# Part 3 — Cross-System Relationships

| Relationship | Triggered at | Notes |
|---|---|---|
| POI → City → Country | POI creation | city auto-reads country; manual country entry allowed for new cities |
| Media → ORG (platform) | TV / Documentary / Game | platform field links to ORG |
| Media → Person (creator) | all Media | single for Book etc.; multi for TV / Movie / Game |
| Media → Concept (topic) | all Media | multi-value, can create new |
| Gear → ORG (brand) | Gear creation | brand can be skipped |
| Gear ← Housework (GearMaintenance) | Gear file body | Maintenance History block auto-aggregates |
| ORG → POI | ORG creation | poi field multi-value |
| Coffee Bean → ORG (roaster) | coffee bean log | roaster links to ORG |
| Coffee Bean → Country (origin) | SOE subtype | origin field links to Country |
| Experience → POI (venue) | Experience creation | optional |
| Experience → ORG | Experience creation | optional |
| Pet Medical → POI (clinic) | medical log | clinic field links to POI, multi-value |
| Pet Medical → Drug (medications) | medical log | medications field links to Drug, multi-value |
| Drug ← Pet Medical | Drug file body | Medical Records block aggregates all medical entries linking this drug |

---

# Part 4 — Field Format Conventions

| Format | Example | Notes |
|---|---|---|
| Single wikilink | `"[[New York]]"` | wikilink wrapped in quotes |
| Multi wikilink | `- "[[A]]"` newline list | YAML list format |
| Date | `"2026-04-29"` or `2026-04-29` | both fine, stay consistent |
| Number | `55.4` | no quotes |
| Empty number | `null` | when not filled |
| Empty string | `""` | when a text field is skipped |
| Empty list | `[]` | when a multi-select field has no selection |

---

*Keep this document in sync when scripts or fields change.*
