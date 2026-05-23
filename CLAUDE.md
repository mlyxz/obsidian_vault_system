# Vault Rules for Claude

Operational rules for AI agents working in this vault.  
Pair this with your global `~/.claude/CLAUDE.md` (or equivalent) for cross-project defaults — this file covers vault-specific rules only.

## Folder Access

| Folder | Sensitivity | Rule |
|---|---|---|
| 0 Journal | high | excluded by default; explicit per-session access only |
| 1 Entity | low | primary workspace |
| 2 Life/Lifestyle | medium | default workspace |
| 2 Life/Lifelog | medium | default workspace if needed |
| 2 Life/Mental | high | never accessed; explicit per-session opt-in required, expires at session end |
| 2 Life/Finance | high | excluded by default |
| 3 Pet | medium | default workspace |
| 4 Writing | medium | excluded by default |
| 5 Work | high | excluded by default |
| 6 Knowledge | low | default workspace |
| 7 System | low | primary workspace |
| 8 Output | low | primary workspace |
| Archive | medium | read-only; confirm before moving files in |
| Attachment | high | never accessed |

Customize this table to match your own privacy model. The principle is: anything emotionally heavy, financially private, or work-confidential stays out of AI context by default.

## Hard Rules

1. **Never modify body content** of existing notes unless explicitly instructed. Default to creating new files or editing YAML frontmatter only.
2. **No new top-level folders** without explicit instruction.
3. **Design work follows the Matisse spec.** Never pick colors or styles arbitrarily — refer to [docs/matisse_spec.md](docs/matisse_spec.md).
4. **Removed files go to Archive**, not deletion. Confirm before moving.
5. **High-sensitivity folder access expires at session end** — don't carry it forward.

## Conventions

See [docs/data_conventions.md](docs/data_conventions.md) for the full reference. Quick version:

- **YAML keys**: lowercase English; values controlled, Dataview-compatible
- **Files**: lowercase + underscores (`my_note.md`)
- **Dates in filenames**: `YYYY-MM-DD`
- **Wikilinks**: `[[filename]]` only, no path prefixes
- **Tags**: minimal — three active (`#log`, `#reflection`, `#memos`); new tags require explicit reason
- **Instructions files** in `7 System/Instructions/` carry type suffixes: `_spec`, `_sop`, `_structure`, `_index`, `_brief`, `_changelog`

## Entity & Lifelog Systems

Most structured data entry happens via three QuickAdd macros in `7 System/Scripts/`. Don't hand-write frontmatter — use the macros or ask the user to run them. See:

- [docs/2_entity_system.md](docs/2_entity_system.md)
- [docs/3_lifelog_system.md](docs/3_lifelog_system.md)

## Agent Log

After any session that modifies vault content, write a log entry at  
`8 Output/agent-log/YYYY-MM-DD-description.md`.

Include:

- What changed (files affected, types of edits)
- Anything skipped or deferred (with reason)
- Issues noticed but not acted on
- Open questions for follow-up

External pipelines that auto-write into the vault don't need agent logs — those have their own provenance. Agent logs are for interactive sessions only.

See [docs/agent_log.md](docs/agent_log.md) for the reasoning.

## Why these rules exist

Most of this vault's structural maintenance is done by AI. The rules above do three things:

1. **Keep privacy-sensitive content out of AI context** — the Mental / Finance / Work / Daily-journal exclusions.
2. **Force a discipline on what AI can change unilaterally** — body content untouched, no new top-level folders, removal goes to Archive.
3. **Leave a trail** — every AI-driven change is logged, so I can audit months later.
