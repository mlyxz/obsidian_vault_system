**English** · [中文](4_ai_collaboration.zh.md)

---

# AI Collaboration

## Background

This system works as well as it does because AI can now help with the visual work, bulk automation, monthly-report summaries, and more. But letting AI into a private notes system carries real risk — so how you collaborate with it, and what constraints you set, are an important part of running the vault.

I use Claude, so Claude is the example here; adapt as needed for other AI tools.

## The Design

### 0. Turn off the training option

Before anything else, the very first thing:

- In Settings → Privacy, turn off "Help improve Claude", so your information isn't used for training.
- In API mode it isn't used for training by default, so API mode can skip this.

### 1. Folder access tiers — keep AI out of what's not its business

[`../CLAUDE.md`](../CLAUDE.md) lays out the detailed folder hierarchy and an access-permission table. Privacy-sensitive areas (the diary, the mental / finance / work folders) are excluded by default. Open workspaces (entity, system, output, knowledge) are fair game.

In practice the privacy permissions are enforced strictly — the diary can't be read or modified. Strictly enough that when I do want Claude to change something in there, it first needs me to amend the wording of this constraint file, or it won't proceed.

### 2. Agent log — every modification leaves a trail

After any session that touches vault content, the agent writes a markdown log to `8 Output/agent-log/YYYY-MM-DD-description.md` recording:

- What changed (files affected, types of edits)
- Anything skipped or deferred (with reason)
- Issues noticed but not acted on
- Open questions for follow-up

This is a discipline, written into `CLAUDE.md` as a top-level constraint. Cost: one tiny file per session. Benefit: a complete audit trail, and an easy way to re-orient months later.

See [`agent_log.md`](agent_log.md) for the full discussion.

## Input and output — two folder patterns

Two vault folders set up for AI automation:

### `7 System/` — the agent's library

- **`7 System/Instructions/`** — markdown specs and SOPs (standard operating procedures) for agents to read. For example, [`monthly_report_sop.md`](monthly_report_sop.md) tells Claude exactly how to produce a monthly report. Filenames are constrained to type suffixes (`_spec`, `_sop`, `_structure`, etc.) so the agent can scan the folder and know what kind of doc each is.
- **`7 System/Scripts/`** — QuickAdd macros (covered in [`2_entity_system.md`](2_entity_system.md) and [`3_lifelog_system.md`](3_lifelog_system.md)).
- **`7 System/Templates/`** — Templater templates for new file creation. Mostly superseded by QuickAdd, but the daily journal template still lives here.

### `8 Output/` — the agent's surface

Dashboards, generated reports, agent logs. Everything that's a **product** of the system, not a **source**.

Splitting the two folders helps both humans and agents tell "what a human created" from "what the AI created". An agent can freely regenerate things in `8 Output/`; it can't unilaterally rewrite things in `1 Entity/` or `2 Life/`.

## The CLAUDE.md philosophy

The vault's `CLAUDE.md` sits next to the vault folder — Claude reads one level up to pick it up — and it is the **single source of truth** for AI behavior here.

Three principles:

1. **Privacy constraints** — a clear, strict division of folder permissions; the access table can be enforced by any agent.
2. **Conventions are encoded** — the QuickAdd scripts own data entry, so the rules don't drift.
3. **Every modification leaves a trail** — the agent-log discipline makes AI-driven changes auditable.

Customize the template for your own vault — see [`../CLAUDE.md`](../CLAUDE.md).
