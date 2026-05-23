**English** · [中文](2_entity_system.zh.md)

---

# Entity System

## Background

Once you really start keeping a diary, certain nouns start showing up again and again — entities, the ones that interface with outside information: restaurants, coffee shops, books, films, concepts you've been into lately, fields you're studying, even medications. They turn up in everyday life, and at the same time they carry plenty of information worth digging into.

Take an example: the vet prescribed my dog three medications. I'd probably mention it in passing in my diary — but if each drug's effects and cautions stay buried in a diary entry, using them later becomes a hassle. So the better approach is to give each drug its own file, linked together through Obsidian's wikilinks.

But there's a practical problem with that. For a newly created entity, to fill in its information I have to click into that wikilink — and the diary writing gets interrupted. On top of that, to keep it manageable, it needs some necessary frontmatter.

So — is there a way to neither interrupt the writing nor leave entities without the information they need? That's where this entity system came from — built on QuickAdd and some JS scripts.

## The Design

Three QuickAdd macros:

- **`insert_entity.js`** — triggered from anywhere mid-writing (bind a hotkey; mine is `⌘⌥E`). Pick the entity type, fill the necessary fields right in the prompts that pop up; the file is created in its preset folder, and `[[Entity Name]]` is inserted at the cursor in the diary. Done in 5–10 seconds, sentence unbroken.
- **`fill_entity_properties.js`** — for an entity page that already exists; once invoked, it's turned into the matching template automatically.
- **`log_tracking.js`** — a different purpose, covered in [3_lifelog_system.md](3_lifelog_system.md).

https://github.com/user-attachments/assets/de542399-86ea-428f-909f-a0acc2765538

*`insert_entity.js` triggered mid-writing: pick the entity type, the rest is field prompts — the new file and the `[[wikilink]]` are created without leaving the sentence.*

## Entity Types

12 types, each with a defined frontmatter field structure. Subtypes and conditional fields are handled by the macros.

- Places, organizations, people — the three pillars of information management. In actual PKM (personal knowledge management), organizations and people aren't really that important; decide whether to use them case by case.
- Media — mostly the mental consumption of daily life.
- Consumables and goods — the material side of life.
- Experience and Projects — e.g. hiking routes walked, training attended.

That's roughly the grouping; the specifics:

| Type | Examples | Key fields |
|---|---|---|
| POI | coffee shops, restaurants, museums | subtype, country, city, featured |
| Country, City | placeholder pages (stubs) | minimal — usually auto-created |
| ORG | businesses, organizations | subtype, country, poi |
| Person | people | country |
| Media | books, films, TV, games, podcasts | subtype, creator, country, topic, status, featured |
| APP | software | subtype, license type, price, status |
| Gear | physical equipment | subtype, brand, price, status |
| Drug | medications | aliases, purpose, alert |
| Experience | exhibitions, races, training | subtype, start/end dates, venue, status |
| Project | personal projects | subtype, dates, status |
| Concept | ideas, frameworks, domains of interest | related |

For the **complete field definitions of all 12 types** — every subtype, conditional field, and cross-system link — see [`entity_lifelog_reference.md`](entity_lifelog_reference.md). For blank YAML scaffolds see [`../examples/templates/`](../examples/templates/); for a worked example with auto-aggregated backlinks see [`../examples/entity-case/`](../examples/entity-case/).

## Mentioned In

Every entity (except a few specialized types) uses a DataviewJS block to aggregate everything across the vault that mentions it — fully auto-generated, forming a wiki of your life:

```dataviewjs
const name = dv.current().file.name;
const pages = dv.pages('-"Templates"')
  .where(p => p.file.outlinks.some(l => l.path === dv.current().file.path));
// ... for each page that links here, list it with surrounding context lines
```

This is the core of the system. Through it, the entity page becomes a living surface — every diary mention, every lifelog reference, every related note auto-surfaces, each with the line above and below the wikilink for context. No manual maintenance, no separate "backlinks" pane needed.

For example: I mention reading *Demian* in my diary, and I also import my Kindle highlights and notes for *Demian* — through the "Demian" entity, everything I've consumed and thought about that book across the whole vault converges into one place.

See `examples/entity-case/1 Entity/POI/SEY Coffee.md` for the rendered effect, with three sample daily notes feeding it.

## Specialized variants

A few entity types swap out (or supplement) the Mentioned In block:

- **Drug** entities get a **Medical Records** block instead — DataviewJS querying `2 Life/Lifelog/Pet Medical/` for any visits that referenced this drug, sorted by date. Answers "every time we used this medication, with date and complaint" without scrolling.
- **Gear** entities get a **Maintenance History** block in addition to Mentioned In — DataviewJS querying `2 Life/Lifelog/Housework/` for GearMaintenance entries mentioning this gear. "When was the coffee grinder last serviced?" answered instantly.

The pattern is reproducible: any entity that has a corresponding lifelog stream can get a domain-specific aggregation block embedded directly in its page.
