# Visual System — Matisse · Editorial Warmth

## The Design

An editorial-warm palette borrowed from Matisse's chromatic logic, layered on top of the **Baseline** community theme.

**Color is semantic, not decorative.** Each hue carries a consistent meaning across H1, bold, links, tags, callouts, dataview output — every surface. Once your eye learns the system, you start parsing meaning before reading words.

- **Vermilion** `#C03828` — primary anchor (H1, bold, links, tags, bullet markers, active UI)
- **Cobalt** `#2E6A9F` — secondary register (italic, inline code, dataview, info callouts, YAML keys)
- **Ochre** `#C4913A` — attention (`==highlight==`, warning callouts, search matches)
- **Viridian** `#5A8265` — success / done
- **Carbon / Warm mid / Muted / Faint** — four grays for body text and recessive labels
- **Cream / Panel** — warm backgrounds

**One bold accent at a time.** Red carries the visual weight (sparingly — maybe 5% of the visible field). Everything else recedes into warm grays and cream.

**Flat, not decorated.** No gradients, no shadows on content. Borders only where they carry semantic meaning (H2 vermilion underline, callout left border).

**Bilingual type pairing:**

- **Body**: Spectral + Source Han Serif SC — matched weights between scripts so a mixed paragraph reads at one density.
- **Interface**: DM Sans + PingFang SC — same principle.
- **Mono**: Sarasa Mono SC (Cascadia Code merged with CJK monospace) — handles Chinese in code blocks cleanly.

1.85 line-height to suit dense bilingual reading.

![A daily note rendered under the Matisse visual system](../assets/visual.png)

*A daily note in reading view — the three H1 sections (`DAILY LOG` / `REFLECTION` / `MEMOS`), semantic color, inline badges, and the warm cream ground.*

## Files

- [`../snippets/MatisseStyle.css`](../snippets/MatisseStyle.css) — the full implementation
- [`matisse_spec.md`](matisse_spec.md) — the full design spec with selectors, exact rules, and per-element rationale

## Why it matters

Reading my own vault is genuinely pleasant three years in. The visual system isn't dressing — it's what keeps me opening Obsidian every day, which is what keeps the rest of the system fed. Without it I'd have stopped writing in here, and none of the entity / lifelog scaffolding above would exist.
