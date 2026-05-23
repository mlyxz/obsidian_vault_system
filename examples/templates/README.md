# Daily Journal Template

Three H1 sections in fixed order — `# DAILY LOG`, `# REFLECTION`, `# MEMOS` — paired with frontmatter that drives the monthly aggregator.

## The three sections

- **DAILY LOG** — logistics. Timestamped bullets, granular, nested where useful. What happened today.
- **REFLECTION** — subjective. Free prose. Often a single honest paragraph; fine to leave empty on a flat day.
- **MEMOS** — short fragments, each prefixed with a `` `HH:MM` `` timestamp. Often auto-imported from Telegram rather than typed here.

For realistic filled-in examples, see the three sample daily notes in [`../entity-case/`](../entity-case/).

## Frontmatter fields

- `city` — a wikilink to a City entity, e.g. `"[[New York]]"`
- `Weather` — a YAML list, typically one emoji (`☁️` / `☀️` / `🌧️`)
- `Sleep` — a YAML list, typically one value like `8H` / `7.5H`
- `Year` / `Diary Date` / `Week Day` / `Week` / `Month` — auto-filled by Templater date placeholders

## Usage

- **Requires the [Templater](https://github.com/SilentVoid13/Templater) plugin** for the `{{date:...}}` placeholders to auto-fill on file creation. Point Templater at this template for new files in `0 Journal/Daily/`.
- **Inline Dataview fields** like `[DURATION:: 70]`, `[MEAL:: ...]` carry structured data alongside prose. Use them where natural; don't force every field every day.
- **Tags** like `#WORKOUT` are applied inline so the monthly aggregator and Dataview can slice by activity.

## Entity / Lifelog frontmatter?

Not here. Their structure (every type, every field, every option) lives in [`../../docs/entity_lifelog_reference.md`](../../docs/entity_lifelog_reference.md); the QuickAdd macros in [`../../scripts/`](../../scripts/) create those file types interactively, so blank scaffolds aren't needed for everyday use.
