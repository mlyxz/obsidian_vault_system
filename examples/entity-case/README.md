# Entity Case Study — SEY Coffee

A self-contained mini-vault that demonstrates how an entity page automatically aggregates references from across a vault.

> **Prerequisite:** the `Mentioned In` block is DataviewJS — it only renders if you open this folder as an Obsidian vault with the [Dataview](https://github.com/blacksmithgu/obsidian-dataview) plugin installed and **JavaScript Queries** enabled. Without the plugin you'll see raw code; that's expected, not a bug.

## What's here

Laid out like a real vault — numbered top-level folders, entity-type subfolders — so it doubles as a live demo of the structure described in [docs/folder_structure.md](../../docs/folder_structure.md):

```
0 Journal/Daily/    2026-05-13.md, 2026-05-14.md, 2026-05-15.md
1 Entity/POI/       SEY Coffee.md
1 Entity/Country/   United States.md
1 Entity/City/      New York.md
```

- **`SEY Coffee.md`** — the entity detail page (a POI, with frontmatter linking to its country and city)
- **`United States.md` / `New York.md`** — entity stubs so the `country` / `city` wikilinks resolve
- **the three daily notes** — each an ordinary day (sleep, gym, meals, errands, reading) that happens to mention `[[SEY Coffee]]` once or twice in passing. They follow the real daily-journal template — frontmatter + `# DAILY LOG` / `# REFLECTION` / `# MEMOS`; see [docs/1_daily_writing.md](../../docs/1_daily_writing.md). One reflection is intentionally left blank, as real entries often are.

## How to use

Open **this folder** as an Obsidian vault, with Dataview installed (JavaScript Queries enabled). Open `1 Entity/POI/SEY Coffee.md` in reading view.

You should see:

1. The entity's frontmatter properties (category / subtype / country / city / featured)
2. Two `[!question]` callouts (the entity's body content — facts about the place)
3. A `# Mentioned In` section at the bottom that **auto-lists the three daily notes**, each with the surrounding context lines

![SEY Coffee entity page in Obsidian reading view](../../assets/sey_entity.png)

*`SEY Coffee.md` rendered: the frontmatter properties, the two `[!question]` callouts, and the `Mentioned In` block auto-listing the daily notes that reference it — each with the surrounding context lines.*

## What this demonstrates

- **Entity as anchor** — one file holds the canonical information about a thing (here, a coffee shop)
- **Frontmatter links** — `country` and `city` are wikilinks to other entities, so the graph view and any Dataview query can traverse them
- **Auto-aggregated backlinks** — the DataviewJS block at the bottom scans the whole vault for inbound wikilinks and renders them inline with surrounding context — no manual maintenance, no separate "backlinks" pane required
- **Links live inside daily writing** — the sample daily notes show `[[SEY Coffee]]` appearing mid-sentence in an ordinary journal entry. That's the whole point of the entity system: you link while writing, and the entity page assembles itself.
