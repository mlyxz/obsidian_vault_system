**English** · [中文](1_daily_writing.zh.md)

---

# Daily Writing

## Background

My Obsidian started as a diary, so there isn't really an obvious pain point here. But "how should a diary be written" is a question that always needs answering. And there's another one to answer too: I've written all this, yet afterwards I can't remember any of it or put it to use.

After iterating up to now, the current version feels about right:

- Log carries the day's running account — it answers "what did I do today, where did I go".
- Reflection is where pure feeling goes. This content matters most as same-day venting; its value for later review is low — so it just sits in that day's note as a kind of archive. Write it if you have something, leave it blank if you don't.
- Memos pairs with external input (see the telegram-to-obsidian repo) — it gathers the day's stray sparks of thought. Jot down whatever comes to mind, and it lands in that day's note as an archive.
- A separate memo-feed page surfaces every Memo, so they don't get ground away under a mountain of daily entries.
- An AI monthly-report SOP (standard operating procedure) provides the whole picture and the overview.

Details below.

## The Design

This daily-writing setup has four parts, mainly addressing capture and basic surfacing.

### Piece 1 — Three-section daily template

Each day's note has three fixed top-level (`H1`) sections, each tagged for Dataview:

```
# DAILY LOG       — what happened, the day's stream; books read / restaurants visited are captured through the entity system, so the record gets done as you write the diary
# REFLECTION      — internal life, subjective
# MEMOS           — short notes (often imported from Telegram)
```

This split keeps logistics and feelings apart without forcing a complex template. I did once build a fairly elaborate template, and it wasn't good to use — it raised the bar for writing a diary far too much. I ended up back at this simple version: very low friction to write, and still worthwhile. Most days a section is short or even empty — that's fine, no need to force it.

Frontmatter (the property block at the top of a note) holds the structured data used to generate the monthly report: `Year`, `Diary Date`, `Week Day`, `Week`, `Month`, `city`, `Weather`, `Sleep`. These are all things I personally need for later summaries — add or drop fields to fit your own situation.

See [`../examples/templates/daily_journal.md`](../examples/templates/daily_journal.md) for the template file.

### Piece 2 — Telegram-to-Obsidian sidecar

The `#memos` section is filled by an external pipeline: a Telegram bot receives the short notes I send from my phone and appends them to that day's daily file.

This matters. Obsidian itself is heavy — it isn't software built for lightweight day-to-day capture; if the input end isn't light enough, the record at the end shrinks badly. (This Telegram channel basically replaces what I used to use flomo for.)

For the implementation, see the repo: [`telegram-to-obsidian`](https://github.com/mlyxz/telegram-to-obsidian). Not strictly required to use this vault system, but a model for how an external pipeline can write into the vault.

### Piece 3 — Monthly report SOP for AI

There isn't much to say about AI summarizing the diary in itself — this step just exists to put the over-scattered data to use, to build a relatively whole sense of life. In practice it's been genuinely useful: it doesn't just repeat the data back at you, it organizes the scattered information into coherent, connected pieces that help me understand my current state of life.

The angles I currently have the AI summarize include: body and state review, the month's decisions, accomplishments, inputs and outputs, and so on. This part is easy to adjust on demand.

[`monthly_report_sop.md`](monthly_report_sop.md) is a complete SOP — an SOP rather than a skill (a capability fixed into place in Claude), because the frequency is low, and because as the diary's own content evolves, what each month needs summarized may change too. An SOP runs once a month and stays easy to tweak each time. At month's end, just hand it to Claude.

Output goes to `0 Journal/Monthly/YYYY-MM.md`. The daily is the raw material; the monthly is the dashboard. AI does the dashboard.

### Piece 4 — Visual system

I hold fairly high visual standards for writing and for the editor — the thing that comes out, and the act of writing itself, both have to look good and feel comfortable, or I won't keep recording. I also have two fairly specific needs: first, Chinese, English, and mixed bilingual text — the type has to look good and stay consistent across all of these; second, color should be used to help surface information, but must never be gaudy.

The Matisse visual system (see [`visual_system.md`](visual_system.md) and [`matisse_spec.md`](matisse_spec.md)) was built **specifically to support daily writing**. It's a complete set of visual constraints — usable as a visual-identity standard across all sorts of places. The stylesheet itself is included: [`MatisseStyle.css`](../snippets/MatisseStyle.css) — drop it straight into Obsidian's appearance CSS snippets to enable it.

The broad visual principles:

- **Warm cream ground, near-black text** — easy on the eyes to read
- **Semantic color** — red / blue / ochre / viridian each carry meaning, surfacing information efficiently
- **Bilingual type pairing** — Spectral + Source Han Serif for body text, matched at the same weight, so mixed Chinese–English paragraphs don't read as visually inconsistent

---

This is the main body of the vault's design. With this part in place, it covers the bulk of day-to-day writing and use. The input end always comes first — only with writing, recording, and enough information captured can you talk about downstream use and insight.
