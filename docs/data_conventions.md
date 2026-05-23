# Data Conventions

## The Pain

Conventions drift the moment they're not enforced. I lost a year of vault quality to "let me just add this one ad-hoc field". Dataview queries silently broke, frontmatter values diverged in casing, link styles became inconsistent — and once it rotted, fixing it required touching hundreds of files.

## The Design

A small set of hard rules, encoded in the QuickAdd scripts. The scripts own all data entry — so the rules are followed because there's no other path. Manual frontmatter editing is the exception, not the rule.

## Rules

### Naming

- **Files**: lowercase + underscores. `my_note.md`, never `My-Note.md` or `myNote.md`.
- **Dates in filenames**: `YYYY-MM-DD`.
- **Instructions files** in `7 System/Instructions/` carry type suffixes:

  | Suffix | Used for |
  |---|---|
  | `_spec.md` | Design or technical specification |
  | `_sop.md` | Step-by-step operational procedure |
  | `_structure.md` | How something is organized |
  | `_index.md` | Reference list or index |
  | `_brief.md` | Briefing template or summary format |
  | `_changelog.md` | Version and update history |

### YAML Frontmatter

- **Keys**: lowercase English (controlled vocabulary).
- **Values**: English when constrained (status enums, subtypes); free-text values can be any language.
- **Wikilinks** for fields pointing to entities:
  ```yaml
  country: "[[United States]]"
  ```
- **Lists** for multi-value fields:
  ```yaml
  creator:
    - "[[Author A]]"
    - "[[Author B]]"
  ```
- **Status values** carry an emoji prefix for at-a-glance readability:
  ```yaml
  status: "✅DONE"
  featured: "⭐️FEATURED"
  ```
  The emoji is visual. The text after stays Dataview-filterable.

### Wikilinks

`[[filename]]` only — no path prefixes (`[[folder/note]]`). Filenames are globally unique in the vault, and absolute paths break the moment a file moves.

### Tags

Three active tags, all on daily entries:

- `#log` — daily logistics
- `#reflection` — daily subjective
- `#memos` — Telegram-imported short notes (auto-applied)

New tags require an explicit reason. If a thing could be a tag, it's usually already a structured entity link instead — entities give you everything tags do plus a backlinks network.
