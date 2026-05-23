# Lifelog Dashboard — BODY PAGE

This folder showcases the visualization side of the lifelog system: a DataviewJS dashboard that aggregates time-series logs into stats, line charts, and a sortable table.

> **Prerequisite:** `BODY PAGE.md` is built entirely in DataviewJS — it only renders with the [Dataview](https://github.com/blacksmithgu/obsidian-dataview) plugin installed and **JavaScript Queries** enabled. Without the plugin you'll see raw code; that's expected, not a bug.

## What's here

- `BODY PAGE.md` — a self-contained dashboard built entirely in DataviewJS (no external scripts required)
- `2 Life/Lifelog/Body Measurement/` — 27 sample measurement entries (2025-08 → 2026-05) so the dashboard renders out of the box

## What it shows

Reading from `2 Life/Lifelog/Body Measurement/` (measurement notes, one per reading, with frontmatter fields `weight_kg`, `body_fat_pct`, `muscle_pct`, `metabolism_cal`), this page renders:

- A **6-cell stat grid** showing the latest values vs. the previous reading, with up/down trend badges colored by whether the trend is "good" for that metric (e.g. lower weight = green, lower muscle = red)
- A **`1M / 3M / ALL`** range filter
- **Six line charts** — weight, body fat %, fat kg, muscle %, muscle kg, metabolism
- A **paginated "all records" table** with a `SHOW MORE` button

## Try it now

This folder is a **runnable mini-vault**. With Dataview + JavaScript Queries enabled, open `BODY PAGE.md` in reading view — it renders from the 27 sample entries spanning 2025-08 → 2026-05. Works whether you open this folder as its own vault or open the whole repo as one vault: `BODY PAGE.md` resolves its data folder relative to its own location.

To run the dashboard against real data, hardcode your own `2 Life/Lifelog/Body Measurement/` path in the `dv.pages(...)` call (there's a comment in the file showing exactly where).

> **A note on the `1M` / `3M` filters:** they filter relative to *today's* date. Because this sample data is fixed, those windows will eventually fall past it — open this repo long after publication and `1M` / `3M` may show "not enough data". The dashboard defaults to `ALL`, which always renders regardless of date. In a live vault with ongoing entries, all three filters stay meaningful.

## Plugins

- [Dataview](https://github.com/blacksmithgu/obsidian-dataview), with **JavaScript Queries** enabled — required
- [QuickAdd](https://github.com/chhoumann/quickadd) — optional; the dashboard's `LOG BODY` button triggers a QuickAdd macro named `Lifelog`

## Screenshot

![BODY PAGE dashboard rendered in Obsidian](../../assets/lifelog.png)

*`BODY PAGE.md` rendered from the 27 sample entries — the stat grid with up/down trend badges, the `1M / 3M / ALL` range filter, and the six line charts.*
