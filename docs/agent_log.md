# Agent Log

## The Pain

Most of this vault's structural maintenance is done by Claude — filling frontmatter, linking entities, generating monthly reports, periodic sweeps for consistency.

When an AI acts on your vault and you look at the result a week later, you have no idea *why* a field changed or which session touched what. That breaks trust fast. Even worse: it makes mistakes hard to undo intelligently — you can't tell what to revert if you don't know what was intended.

## The Design

Every Claude session that modifies vault content writes a markdown log entry to `8 Output/agent-log/YYYY-MM-DD-description.md`.

Each log records:

- **What changed** — files affected, types of edits
- **Anything skipped or deferred**, with the reason
- **Issues noticed but not acted on** — for follow-up
- **Open questions** — anything the AI wasn't sure about

This is a discipline, not a tool. Claude is told to do it in [`../CLAUDE.md`](../CLAUDE.md), and it just does. Cost: one tiny markdown file per session. Benefit: a complete audit trail and an easy way to re-orient months later.

## Pipelines vs sessions

External pipelines that auto-write into the vault (Telegram-to-Obsidian imports, scheduled scripts, scheduled monthly-report generation) **don't** write agent logs — they're system-level and have their own provenance (commit history, source repo, scheduler logs).

Agent logs are for **interactive AI sessions**, where there's a human in the loop and the "why" is conversational rather than declarative.

## Privacy as the other half

The agent log discipline only works because there's a clear scope of what AI can and can't see. The folder access table in [`../CLAUDE.md`](../CLAUDE.md) is the other half: AI is trusted with the entity / system / output layers, kept out of the journal / mental / finance / work layers by default.

Trust + trail. The log is the trail; the access table is the trust boundary.
