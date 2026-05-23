---
title: Monthly Report SOP
updated: 2026-05-19
---

> This document tells the AI agent how to produce a monthly report from a month of daily journal entries.
> Trigger: when the user asks "summarize last month" or similar.
> Why an .md spec and not a slash skill: monthly reports run once per month, the input format keeps evolving, and the task requires judgment more than execution. A markdown SOP the agent reads at trigger time stays flexible.

---

## Why .md, not a skill

- Skills are good for **high-frequency, fixed-parameter, stable-flow** commands (like `/daily-briefing`).
- A monthly report runs once a month. Input data shape varies because the journaling format is still evolving. The agent needs to **judge** much more than **execute**, and a rigid skill would make output too uniform.
- A markdown spec in `Instructions/` lets the agent read the full doc at trigger time — keeps flexibility, ensures consistency across model versions.

If you want a slash trigger later, create a minimal skill that says "read this doc, then follow it".

---

## Inputs & outputs

### Input
- **Daily folder**: `0 Journal/Daily/YYYY/MM/`, containing `YYYY-MM-DD.md` files
- **Daily structure** (current; evolving):
  - frontmatter: `Year`, `Diary Date`, `Week Day`, `Week`, `Month`, `city`, `Weather`, `Sleep`
  - H1 sections: `# DAILY LOG` (logistics), `# REFLECTION` (subjective), `# MEMOS` (short notes)
  - inline Dataview fields: `[DURATION:: ]`, `[MEAL::]`, `[POST_WORKOUT::]`, etc.
  - tags: `#WORKOUT`, `#DIET`, `#WORKLOG`, `#LEARNING/...`, etc.

### Output
- **Path**: `0 Journal/Monthly/YYYY-MM.md`
- **Filename**: `YYYY-MM.md` (aligns with the `Month` field in daily frontmatter for easy Dataview backref)
- **Minimal frontmatter**:
  ```yaml
  Year: "YYYY"
  Month: YYYY-MM
  city:
    - main city
  ```

---

## Before writing

1. **Read all daily entries — don't skim.** The soul of a monthly report is the cross-day arc; you can't find through-lines without reading start to end.
2. As you read, mentally bucket into:
   - Multi-day events being pushed forward (visa, job search, fitness, learning, etc.)
   - Recurring inner-life themes
   - One-off but significant events (race completions, performance reviews, medical events)
   - High-quote-value sentences
3. **Don't ask the user clarifying questions first** — produce a draft. The user will edit.
4. If the daily entries have obvious structural gaps (almost no Reflection content, frontmatter mostly empty), note this in 1–2 sentences at delivery. Only flag if gaps are significant — don't comment every month.

---

## Report structure (9 sections, fixed order)

### 1. Monthly snapshot

- One or two paragraphs positioning the whole month
- Cover: city / life-stage, the dominant story-lines, where the month ended emotionally
- For a future reader asking "what was March like" — not a logistics dump
- Prose, not bullets

### 2. Numeric dashboard

**Only three dimensions; don't expand**:

- **Fitness**: `X / total days in month`, plus type breakdown (strength × N + running × N, etc.); name missed days with wikilinks
- **Sleep**: average across recorded days, min/max with dates, plus one subjective note tying extremes to events
- **Geography**: main location for the month; if there's a cross-city move, mark the pivot day

If data in the daily is too sparse, **only list what you can extract**. Don't guess to fill the section.

### 3. Top threads

- 2–4 cross-cutting story arcs
- Each: **how it started → how it progressed → where it stands now**
- This is the heart of the report and the hardest part to auto-summarize — requires cross-day inference
- Each thread opens with a bolded one-liner, then a narrative paragraph
- Don't bullet — threads are continuous narrative

### 4. Inner life

- Pulled from Reflection sections and inner-life tags
- Surface recurring themes, contradictions, new realizations
- Each item: a bolded quote as anchor, followed by one sentence relating it to other days/months
- Format: `- **"...(direct quote)..."** ([[YYYY-MM-DD|M/D]]) explanation/relation`
- Usually 5–7 items

### 5. Body & mind

- Prose, not bullets
- Covers: fitness, diet, running/movement, sleep, menstrual cycle, pet medical (if applicable)
- Focus is **pattern recognition**, not log copying
- Newly noticed health signals (a supplement effect, a dietary pattern) get bolded inline

### 6. Achievements this month

- Bullet list
- Things completed / passed / shipped / milestones
- Each item with a date wikilink
- Decisions go in the next section, not here

### 7. Decisions this month

- Bullet list
- Money decisions, purchase decisions, attendance decisions, subscription moves, cancellations
- Each with date wikilink (if a specific date applies)

### 8. Consumed this month

By category (skip empty ones):
- **Read** (books, articles)
- **Watched** (TV, movies, documentaries, interviews)
- **Listened** (podcasts, audiobooks, music)
- **Played** (games)
- **Learned** (learning threads in progress / interests)

Tight list, minimal status (`dropped`, `done`, `in progress`). **No analysis** — the user adds that.

### 9. Excerpts

- Numbered list, usually 10 items
- Direct quotes or condensed scenes
- Each with `([[YYYY-MM-DD|M/D]])` source tag
- Selection criteria: vivid imagery, self-insight, humor/contradiction, future-recall value

---

## Date wikilink format

**Always**: `[[YYYY-MM-DD|M/D]]`

Example: `[[2026-04-09|4/9]]`, `[[2026-04-15|4/15]]`

- The wikilink lets Obsidian jump back to that day
- Display text uses `M/D` for visual brevity
- Don't use plain `(4/9)` — loses navigation
- Don't use `[[2026-04-09]]` — display text becomes too prominent and disrupts reading flow

---

## Punctuation (Chinese-context users)

Use full-width Chinese punctuation in Chinese contexts; half-width in English / numeric / code contexts.

**Examples of full-width**: `，` `。` `：` `；` `？` `！` `（）` `"..."`

**Keep half-width when**: time (`2:25`), ratios (`18/30`), version numbers, file paths, URLs, all-English phrases, code, inline code, Obsidian wikilinks `[[...|...]]`, math operators `+`/`×`/`→`.

**Rule of thumb**: if either side of the punctuation is a Chinese character, use full-width; if both sides are English/numeric/code, use half-width.

(English-only writers can skip this section.)

---

## Voice & tone

- **Mixed Chinese / English**: match the user's natural style; don't force-translate English terms
- **No adverb pileups**: avoid "genuinely", "honestly", "really really"
- **No positivity-washing**: don't elevate everything to "growth" or "gains"; record setbacks, abandonments, self-doubt as they are
- **No emoji** (unless the user requests them)
- **No italicized actions** (like `*sigh*`)
- **Bold deliberately**: for in-section anchor lines and important findings, not as decoration
- **No invented summary lines** (like "April was a month of growth") — the user hates these
- **Preserve user's voice**: sharp, self-deprecating, profane — keep as-is, don't soften
- **Paragraph length**: moderate, but don't sacrifice causal chains for brevity — inner-life and top-threads sections can be longer

---

## Don't

- Don't add a TODO / next-steps block — a monthly is a look-back, not a plan
- Don't give life advice or armchair psychology unless asked
- Don't analyze what numbers mean (e.g. "18 days of training shows discipline") — list data, let the user interpret
- Don't add commentary to the Consume section (unless the user's daily explicitly stated it, like "dropped")
- Don't repeat content — Achievements vs Decisions, threads vs body-and-mind, etc.
- Don't fill in events the user didn't write — if it's not in the daily, it's not in the monthly
- Don't use TaskCreate / TodoWrite for monthly reports — single-shot writing, not multi-step work

---

## After writing

Output the file, then in 1–3 sentences tell the user:
1. Where the file was saved
2. Any obvious recording gaps you noticed (only if significant)
3. **Don't ask "anything to adjust"** — let the user say if they want changes

---

*Adapt this SOP as the daily format evolves.*
