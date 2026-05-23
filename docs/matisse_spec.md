# Obsidian Visual Design System
## Matisse · Editorial Warmth
### For Baseline Theme — Complete Specification v1.0

---

## 0. Design Philosophy

**One strong accent, one supporting accent, warm neutrals.** The palette is derived from Henri Matisse's chromatic logic: deep vermilion (carmine), cobalt blue, ochre gold, and sage green, on a cream ground. Color is used semantically, not decoratively — each hue carries a consistent meaning throughout the entire system.

**The red is not alarming.** `#C03828` is a desaturated, deep carmine. It appears sparingly (H1, bold, links), while 80%+ of the visual field is warm cream and near-black. The effect is "editorial richness", not agitation.

**Flat, not decorated.** No gradients, no box shadows on content. Borders used only where they carry semantic meaning (H2 underline, callout left border).

---

## 1. Color System

```
Vermilion  #C03828   — Primary accent: H1, bold, links, tags, danger callouts
Cobalt     #2E6A9F   — Secondary accent: italic, inline code, info callouts, dataview
Ochre      #C4913A   — Tertiary accent: warning callouts
Viridian   #5A8265   — Quaternary: success callouts
Carbon     #1A1919   — Body text, H2
Warm mid   #2E2B2A   — H3
Muted      #726D67   — Blockquote text, captions, secondary info
Faint      #B3ADA7   — H5/H6 labels, property keys, deemphasized content
Cream      #F8F7F4   — Primary background (notes)
Panel      #EDE9E2   — Secondary background (sidebar, panel areas)
```

CSS variables to declare on `:root`:
```css
--m-vermilion: #C03828;
--m-cobalt:    #2E6A9F;
--m-ochre:     #C4913A;
--m-viridian:  #5A8265;
--m-carbon:    #1A1919;
--m-mid:       #2E2B2A;
--m-muted:     #726D67;
--m-faint:     #B3ADA7;
--m-cream:     #F8F7F4;
--m-panel:     #EDE9E2;
```

Also override Obsidian's global accent variables:
```css
--interactive-accent:       #C03828;
--interactive-accent-hover: #A82E20;
--color-accent:             #C03828;
--color-accent-1:           #A82E20;
--color-accent-2:           #D44030;
```

---

## 2. Typography

### Font Stack
```css
--font-text:      'Spectral', 'Source Han Serif SC', 'Noto Serif CJK SC', 'LXGW WenKai', serif;
--font-interface: 'DM Sans', 'PingFang SC', 'Source Han Sans SC', 'Noto Sans SC', sans-serif;
--font-monospace: 'Sarasa Mono SC', 'Cascadia Code', 'JetBrains Mono', monospace;
```

**Rationale:** Spectral handles Latin serif (body text). Source Han Serif SC / Noto Serif CJK SC handles all CJK characters, matching Spectral's weight proportions. DM Sans handles interface (sidebars, labels, tags). Sarasa Mono SC is Cascadia Code merged with CJK monospace — handles code with Chinese characters cleanly.

### Scale
```css
--font-text-size:        16px;   /* Base body size */
--line-height-normal:    1.85;   /* Generous — suits mixed Chinese/English reading */
--line-height-tight:     1.35;   /* For UI labels, tags, captions */
--line-height-code:      1.65;   /* Code blocks */
```

### Weights used
- 400 regular — body text
- 500 medium — H3, H5/H6
- 600 semibold — H3, H4 uppercase labels
- 700 bold — H1, H2, bold inline text

---

## 3. Headers

### H1
- Color: `#C03828` (Vermilion)
- Weight: 700
- Letter-spacing: -0.025em
- Font: `--font-text` (Spectral)
- No border, no padding
- Role: page title, document anchor — one per note

Selectors: `.markdown-rendered h1`, `.cm-line .cm-header.cm-header-1`

### H2
- Color: `#1A1919` (Carbon)
- Weight: 700
- Letter-spacing: -0.015em
- Border-bottom: `1.5px solid rgba(192, 56, 40, 0.16)` — faint vermilion underline
- Padding-bottom: 5px
- Role: major section divider

Selectors: `.markdown-rendered h2`, `.cm-line .cm-header.cm-header-2`

### H3
- Color: `#2E2B2A` (Warm mid)
- Weight: 600
- Letter-spacing: 0
- No border
- Role: subsection

Selectors: `.markdown-rendered h3`, `.cm-line .cm-header.cm-header-3`

### H4
- Color: `#726D67` (Muted)
- Weight: 600
- Font-size: 0.95em
- Letter-spacing: 0.01em
- Font: `--font-interface` (DM Sans + PingFang SC) — sans-serif signals the level shift from H1–H3 Spectral/serif; applies to both Latin and CJK
- Role: lowest true heading; readable but clearly subordinate to H3

Selectors: `.markdown-rendered h4`, `.cm-line .cm-header.cm-header-4`

### H5
- Color: `#B3ADA7` (Faint)
- Weight: 600
- Font-size: 0.78em
- Text-transform: uppercase (Latin only; CJK unaffected)
- Letter-spacing: 0.06em
- Role: category / section label — bold uppercase chip

Selectors: `.markdown-rendered h5`, `.cm-line .cm-header.cm-header-5`

### H6
- Color: `#B3ADA7` (Faint)
- Weight: 400
- Font-size: 0.78em
- Normal case, no extra letter-spacing
- Role: soft annotation label — subordinate to H5 via weight and casing, no italic (CJK fonts lack true italic glyphs)

Selectors: `.markdown-rendered h6`, `.cm-line .cm-header.cm-header-6`

---

## 4. Inline Text Elements

### Body text
- Color: `#1A1919`
- Font: `--font-text` (Spectral + CJK fallback)
- Size: 16px
- Line-height: 1.85

### Bold `**text**`
- Color: `#C03828` (Vermilion) — same as H1
- Weight: 700
- Rationale: bold is an in-text "heading impulse"; using the same accent creates visual rhythm without adding a new color

Selectors: `.markdown-rendered strong`, `.cm-strong`

### Italic `*text*`
- Color: `#2E6A9F` (Cobalt)
- Font-style: italic
- Rationale: italic signals a different register (foreign term, citation, emphasis); cobalt distinguishes it from bold without competing

Selectors: `.markdown-rendered em`, `.cm-em`

### Bold + Italic `***text***`
- Color: `#C03828` (Vermilion), bold weight, italic style
- The vermilion wins; the italic posture carries the emphasis nuance

Selectors: `.markdown-rendered strong em`, `.markdown-rendered em strong`, `.cm-strong.cm-em`

### Highlight `==text==`
- Background: `rgba(196, 145, 58, 0.18)` — warm ochre wash
- Color: `#1A1919` (Carbon) — text color unchanged, background carries the highlight
- Border-radius: 2px
- No outline
- Rationale: ochre is the Matisse "accent of attention", warmer than a fluorescent yellow

Selectors: `.markdown-rendered mark`, `.cm-highlight`

### Strikethrough `~~text~~`
- Color: `#B3ADA7` (Faint) — text fades to match the deletion meaning
- Text-decoration: line-through with color `#B3ADA7`

Selectors: `.markdown-rendered del`, `.cm-strikethrough`

### Links (internal)
- Color: `#C03828`
- Text-decoration: none
- Border-bottom: `1px solid rgba(192, 56, 40, 0.28)` — soft underline
- Hover: border-bottom-color becomes full `#C03828`

Selectors: `.internal-link`, `.cm-hmd-internal-link`

### Links (external)
- Same color as internal
- Optional: add a tiny external icon via `::after { content: "↗"; font-size: 0.7em; }` — keep subtle

Selectors: `.markdown-rendered a.external-link`

### Unresolved links (broken internal links)
- Color: `#B3ADA7` (Faint) — signal the note doesn't exist yet without alarming
- Border-bottom: `1px dashed rgba(179, 173, 167, 0.5)`

Selectors: `.is-unresolved`

### Footnote reference
- Color: `#C03828`
- Font-size: 0.75em
- Vertical-align: super
- No border-bottom

---

## 5. Inline Code

```
Background:   rgba(46, 106, 159, 0.09)   — very light cobalt wash
Color:        #2E6A9F                      — Cobalt
Border-radius: 3px
Padding:      1px 6px
Font:         --font-monospace (Sarasa Mono SC)
Font-size:    0.87em
```

**Priority fix:** Set via both CSS variables AND class selectors to override Baseline's `--code-normal`:
```css
body {
  --code-normal:     #2E6A9F;
  --code-background: rgba(46, 106, 159, 0.09);
}
```

Selectors (both needed):
- Reading: `.markdown-reading-view :not(pre) > code`, `.markdown-rendered :not(pre) > code`
- Editor: `.cm-s-obsidian span.cm-inline-code`
- Editor formatting chars: `.cm-s-obsidian span.cm-formatting-code` → color `rgba(46, 106, 159, 0.4)`, same background

---

## 6. Code Blocks

```
Background:        #EDEBE6    — slightly deeper warm cream
Color:             #2E2B2A    — Warm mid (not pure black)
Font:              --font-monospace
Font-size:         0.88em
Line-height:       1.65
Border-radius:     6px
Padding:           16px 20px
Border:            none
```

Syntax highlighting: Keep Baseline's defaults. Do not override individual token colors — the code block background alone is enough to differentiate it from body text.

Selectors: `.markdown-rendered pre`, `.markdown-rendered pre code`, `.HyperMD-codeblock`

---

## 7. Lists

### Unordered lists
- Bullet color: `#C03828` (Vermilion) — the bullet is a visual accent, not body text
- Bullet character: keep default `•`
- Text: `#1A1919` (Carbon)
- Nested indent: standard Baseline spacing (do not override)

Selectors: `.markdown-rendered ul > li::marker` → `color: #C03828`

### Ordered lists
- Number color: `#B3ADA7` (Faint) — numerals recede, text is primary
- Text: `#1A1919`

Selectors: `.markdown-rendered ol > li::marker` → `color: #B3ADA7`

### Task lists (checkboxes)
- Unchecked checkbox: border `1.5px solid #B3ADA7`, background transparent, border-radius 3px
- Checked checkbox: background `#C03828`, border `1.5px solid #C03828`, checkmark white
- Checked item text: color `#B3ADA7` (Faint), no strikethrough — the color shift is enough signal
- In-progress items (if using a task plugin): color `#C4913A` (Ochre)

Selectors:
- `.markdown-rendered .task-list-item-checkbox`
- `.markdown-rendered .task-list-item.is-checked .task-list-item-checkbox`
- `.markdown-rendered .task-list-item.is-checked` → text color `#B3ADA7`

---

## 8. Tags

```
Background:    rgba(192, 56, 40, 0.07)
Color:         #C03828
Border-radius: 100px              — pill shape, not square
Padding:       2px 9px
Font:          --font-interface (DM Sans)
Font-size:     0.83em
Font-weight:   500
Letter-spacing: 0.01em
```

Selectors:
- Editor: `.cm-hashtag-begin`, `.cm-hashtag`, `.cm-hashtag-end`
- Reading: `a.tag`
- Properties panel tags: `.multi-select-pill`

---

## 9. Blockquotes

```
Border-left:   3px solid #C03828
Background:    rgba(192, 56, 40, 0.028)
Border-radius: 0 4px 4px 0
Padding:       8px 16px
Color:         #726D67    — Muted
Font-style:    normal     — No italics on blockquote by default
```

Selectors: `.markdown-rendered blockquote`

---

## 10. Callouts

### Structure
All callouts share these base rules:
```
Border-left-width: 3px
Border-top/right/bottom: none
Border-radius: 0 6px 6px 0
Padding: 12px 16px
```

Callout title: font `--font-interface`, font-size 0.78em, uppercase, letter-spacing 0.04em
Callout content: font `--font-interface`, font-size 0.93em, line-height 1.7, color `--m-muted`

### Semantic Mapping

| Type keyword(s) | Border + accent | Background | Palette color |
|---|---|---|---|
| `note`, `info`, `abstract`, `summary`, `tldr`, `tip`, `hint` | `#2E6A9F` Cobalt | `rgba(46,106,159,0.05)` | Cobalt |
| `warning`, `caution`, `attention`, `question`, `help`, `faq`, `todo` | `#C4913A` Ochre | `rgba(196,145,58,0.06)` | Ochre |
| `danger`, `error`, `failure`, `fail`, `missing`, `bug`, `important` | `#C03828` Vermilion | `rgba(192,56,40,0.05)` | Vermilion |
| `success`, `check`, `done` | `#5A8265` Viridian | `rgba(90,130,101,0.05)` | Viridian |
| `quote`, `cite`, `example` | `#B3ADA7` Faint | `rgba(179,173,167,0.07)` | Warm gray |

Use `--callout-color: R, G, B` on each variant so `.callout-title` can use `rgba(var(--callout-color), 1)` for text color without repeating hex values.

Selector pattern: `.callout[data-callout="note"]`, `.callout[data-callout="info"]`, etc.

---

## 11. Tables (Native Markdown)

```
Table font:     --font-interface, 0.9em
Header row:     color #B3ADA7, uppercase, 0.75em, letter-spacing 0.08em, weight 600
Header border:  1.5px solid rgba(192,56,40,0.15) — bottom only
Row border:     0.5px solid rgba(0,0,0,0.06) — bottom only
Row hover:      background rgba(192,56,40,0.025)
Cell padding:   7px 12px
Border-radius on table container: 4px
Alternating rows: none — hover is sufficient
```

Selectors:
- `.markdown-rendered table th`
- `.markdown-rendered table td`
- `.markdown-rendered table tr:hover td`

---

## 12. Images

```
Display:       block
Max-width:     100%
Border-radius: 6px              — subtle rounding, not pill
Border:        0.5px solid rgba(0,0,0,0.07)   — very faint frame
Margin:        1.5rem auto       — centered in reading flow
```

No box-shadow. Flat presentation matches Baseline philosophy.

### Wide images
Images wider than ~600px within the note should be allowed to go to full column width. Do not cap image width below 100% of the content column.

### Image captions
Obsidian renders `![[image.png]]` alt text as visible caption when using the Markdown syntax `![caption](image.png)`. Style the `<figcaption>` or the paragraph immediately following an image:
```
Font:      --font-interface
Font-size: 0.8em
Color:     #B3ADA7 (Faint)
Text-align: center
Margin-top: 6px
Font-style: italic
```

Selectors:
- `.markdown-rendered img`
- `.markdown-rendered .image-embed img`
- `.markdown-rendered figcaption` — if using a caption plugin
- `.markdown-rendered img + em` — common workaround: italic paragraph after image

### Image in reading mode (zoom)
When image is clicked/focused:
- No special style needed beyond Baseline default

---

## 13. Embeds & Transclusions

When one note is embedded in another (`![[Note Title]]`):

```
Border-left:   2px solid rgba(192, 56, 40, 0.2)    — faint vermilion, signals "this is quoted content"
Background:    rgba(192, 56, 40, 0.015)             — barely perceptible tint
Border-radius: 0 6px 6px 0
Padding:       8px 16px 8px 20px
Margin:        12px 0

Embedded H1:   font-size scaled down — treat as H2 weight (not full-page H1)
```

Selectors:
- `.markdown-rendered .internal-embed .markdown-embed-content`
- `.markdown-rendered .internal-embed .markdown-embed-title` → color `#B3ADA7`, font-size 0.78em, uppercase, font `--font-interface`

---

## 14. Frontmatter / Properties Panel

For Obsidian 1.4+ Properties UI (`.metadata-container`):

```
Container background:     transparent
Container border-bottom:  0.5px solid rgba(0,0,0,0.07)
Container margin-bottom:  24px
Container padding-bottom: 16px

Property key (.metadata-property-key):
  Font:          --font-interface
  Font-size:     0.75em
  Color:         #B3ADA7 (Faint)
  Text-transform: uppercase
  Letter-spacing: 0.08em
  Font-weight:   500

Property value (.metadata-property-value):
  Font:          --font-interface
  Font-size:     0.9em
  Color:         #1A1919

Property value — date type:
  Color:         #2E6A9F (Cobalt) — dates read as "system data"

Property value — tags:
  Same pill style as inline tags (vermilion, pill-shaped)
```

For raw YAML frontmatter (in edit mode, between `---` fences):
```
Color:            #726D67 (Muted) — the whole block recedes
Key color:        #2E6A9F (Cobalt)
Value color:      #726D67 (Muted)
Delimiter (---):  #B3ADA7 (Faint)
Font:             --font-monospace
```

---

## 15. Dataview

### Inline query source (editor mode)
```
Background:    rgba(46, 106, 159, 0.08)
Color:         #2E6A9F
Border-radius: 3px
Padding:       1px 5px
Font:          --font-monospace, 0.85em
```

Selector: `.cm-s-obsidian .dataview.inline-query`

### Inline rendered result (reading view)
Style the result value as a data chip:
```
Background:    rgba(46, 106, 159, 0.07)
Border:        0.5px solid rgba(46, 106, 159, 0.2)
Color:         #2E6A9F
Border-radius: 4px
Padding:       1px 8px
Font:          --font-interface, 0.85em, weight 500
Vertical-align: middle
```

Note: Exact selector depends on Dataview version. For 0.5.68, target:
`.markdown-rendered span.dataview-inline-query-result` (if present),
or fall back to `.markdown-rendered .dataview.inline-query`

### Dataview list results
- Style matches native unordered list (bullets vermilion `#C03828`)
- Font: `--font-interface`

Selector: `.markdown-rendered .dataview-result-list-ul`, `.markdown-rendered .dataview-result-list-ol`

### Dataview table
```
Font:           --font-interface, 0.9em
Header:         color #B3ADA7, uppercase, 0.75em, letter-spacing 0.08em, weight 600
Header border:  1.5px solid rgba(192,56,40,0.15) — bottom only
Row border:     0.5px solid rgba(0,0,0,0.06)
Row hover:      rgba(192,56,40,0.025)
Cell padding:   7px 12px
```

Selectors:
- `.markdown-rendered table.dataview thead tr th`
- `.markdown-rendered table.dataview tbody tr td`
- `.markdown-rendered table.dataview tbody tr:hover td`

---

## 16. Horizontal Rules

```
Border: none
Border-top: 1px solid rgba(192, 56, 40, 0.12)   — very faint vermilion
Margin: 28px 0
```

Selector: `.markdown-rendered hr`

---

## 17. Footnotes

### Footnote reference (in body)
```
Color:          #C03828
Font-size:      0.75em
Vertical-align: super
```

### Footnote block (at bottom of note)
```
Border-top:     1px solid rgba(0,0,0,0.08)
Padding-top:    16px
Margin-top:     32px
Font-size:      0.85em
Color:          #726D67 (Muted)
Font:           --font-interface
```

---

## 18. Math (LaTeX)

```
Inline math:
  Color:         #2E2B2A (Warm mid)
  Background:    transparent

Display math (block):
  Background:    rgba(46, 106, 159, 0.04)
  Border-radius: 4px
  Padding:       12px 20px
  Color:         #2E2B2A
```

Selectors: `.math.math-inline`, `.math.math-block`

---

## 19. UI Chrome

### Cursor
```css
.cm-cursor { border-left-color: #C03828; }
```

### Text selection
```css
::selection { background: rgba(192, 56, 40, 0.12); }
```

### Search match highlight
```
Background:    rgba(196, 145, 58, 0.25)    — Ochre wash (distinct from body highlight)
Color:         inherit
Border-radius: 2px
```

Selector: `.search-result-file-matched-text`, `.cm-search-match`

### Active/focused note leaf
```
Background: var(--m-cream)    — no change from default; focus is shown by cursor
```

### Scrollbars (webkit)
```
Width:            4px (vertical), 4px (horizontal)
Track background: transparent
Thumb background: #B3ADA7
Thumb border-radius: 2px
Thumb on hover:   #726D67
```

### Sidebar / file tree
```
Background:             var(--m-panel)  (#EDE9E2)
File name color:        #1A1919
Folder name color:      #2E2B2A, weight 500
Active file background: rgba(192,56,40,0.08)
Active file color:      #C03828
Hover background:       rgba(0,0,0,0.04)
```

### Tab bar
```
Active tab background:  var(--m-cream)
Inactive tab color:     #B3ADA7
Active tab color:       #1A1919
Tab font:               --font-interface, 12px
```

---

## 20. Reading Experience (Layout)

### Note content max-width
```css
.markdown-rendered { max-width: 720px; margin: 0 auto; }
```
Keeps lines at comfortable reading length for mixed Chinese/English.

### Note padding
```css
.cm-editor, .markdown-reading-view { padding: 32px 48px; }
```

### Paragraph spacing
```css
.markdown-rendered p { margin-bottom: 1em; }
```

### List spacing
```css
.markdown-rendered ul, .markdown-rendered ol { margin: 0.5em 0; }
.markdown-rendered li + li { margin-top: 0.3em; }
```

---

## 21. Summary: Color ↔ Meaning Map

| Color | Hex | Used for |
|---|---|---|
| Vermilion | `#C03828` | H1, bold, links, tags, bullet markers, active UI, danger callouts |
| Cobalt | `#2E6A9F` | Italic, inline code, dataview, info/note callouts, YAML keys |
| Ochre | `#C4913A` | Highlights (==mark==), warning callouts, search matches |
| Viridian | `#5A8265` | Success/done callouts only |
| Carbon | `#1A1919` | H2, body text |
| Warm mid | `#2E2B2A` | H3, code block text, math |
| Muted | `#726D67` | H4, blockquote, footnote body, secondary text, YAML values |
| Faint | `#B3ADA7` | H5/H6, strikethrough, unresolved links, ordered list numbers, scrollbar, property keys |
| Cream | `#F8F7F4` | Note background |
| Panel | `#EDE9E2` | Sidebar, code block background |

---

*End of specification.*
*Implementation target: single CSS snippet file saved to `.obsidian/snippets/matisse-editorial-warmth.css`*
