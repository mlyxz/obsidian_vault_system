**English** · [中文](README.zh.md)

---

# Obsidian Vault System

> A diary-first Obsidian system: entity pages that assemble themselves, scattered life-data that turns into dashboards, and AI to maintain it all — shaped through heavy daily use, open-sourced as a reference.

You just keep your diary as usual. In the background, the system quietly pulls together the people, places, books, and ideas that keep recurring in it — plus life's scattered small data (body metrics, the pet's deworming schedule, coffee beans…) — into a record you can actually **search and look back on**.

![An entity page in Obsidian's reading view](assets/sey_entity.png)

*An "entity page" from the system — the page for the SEY Coffee café. The top holds its basic info; the middle, a few facts I noted out of curiosity on my first visit; and the long list at the bottom is everything the system found on its own — every time I mentioned this café in my diary. The whole page runs under the Matisse visual system, covered later on.*

<p align="center">
  <img src="assets/entity_insert.png" alt="Creating an entity with a hotkey mid-writing" width="32%" />
  <img src="assets/lifelog.png" alt="The lifelog dashboard" width="32%" />
  <img src="assets/visual.png" alt="The Matisse visual system" width="32%" />
</p>

*Left to right: creating an entity with a hotkey mid-writing, the lifelog dashboard, and the Matisse visual system that runs throughout — each covered below.*

---

## Who this is for

If you already write in Obsidian but keep feeling "I've written a whole pile, and afterwards I can neither remember it nor use it" — this repo is for you.

You **don't need to know how to code**, but you do need to be willing to install a few Obsidian community plugins and follow a few setup steps (all spelled out below).

## How it works — an example

Say one day you write in your diary: "Went to SEY Coffee today, bought a bag of beans."

As you write it, you press one hotkey — a few seconds, no break in your writing flow, no jumping out — and the system will:

1. create a dedicated page for "SEY Coffee";
2. make that page **automatically collect** every place you mention it — past and future — in your diary (with the surrounding context).

Next time the café comes to mind, open its page: everything between you and it is right there — no scrolling the diary, no searching, no manual upkeep. Books, films, the pet's medications, a concept you've been chewing on lately… all handled the same way.

https://github.com/user-attachments/assets/de542399-86ea-428f-909f-a0acc2765538

*A 26-second screen recording of exactly this — one hotkey, and the new page plus its `[[wikilink]]` appear without ever leaving the sentence.*

That brings up the system's two core terms:

- **Entity** — a "noun" worth its own page: a person, a place, a book, a concept. The system gathers the related records scattered everywhere onto that noun's own page, which slowly grows into "a wiki of your life".
- **Lifelog** — an "event" worth recording, rather than a noun: this weigh-in, the date you washed the sheets, when the pet was last dewormed. Any single entry is worth little, but collected and charted they answer questions like "how has my weight moved over the past six months" or "is it time to wash the sheets again".

## Background

I came to Obsidian through keeping a diary — at first it was just plain text, nothing more.

A year in, I noticed certain things kept recurring in the diary: people, places, books, concepts I'd been mulling over; plus a pile of small facts I didn't want to keep in my head — body weight, when the coffee machine needs cleaning, the pet's deworming schedule. I wanted to lift the first kind out of the diary into pages of their own, and to store the second kind properly — that's where the entity layer and the lifelog came from. But back then upkeep was entirely manual: things got recorded, but when I actually needed them I could still only scroll through page after page.

What truly got the whole system running was when AI could maintain the structure for me: filling in fields, generating monthly reports, doing periodic consistency checks. For the first time it no longer depended on me holding it up by hand; and with a few more advanced scripts, the visualization and automation moved up a level too.

The visual side is the part I never compromised on. If the interface isn't good-looking I simply can't keep at it — and the moment I stop writing, everything above falls apart.

This is the version I've been on for a while and am genuinely happy with. I'm open-sourcing it: partly in case it's useful to someone, partly so that when people ask "how do you actually use Obsidian" I can just hand them a link. There's a lot in here — you don't have to take all of it; take what's useful. Or take nothing, and if even one idea sparks something for you, that's good enough.

## The four parts

The system is made of four parts, each independent — you can use just one of them.

### 1 · Daily writing — making the act of keeping a diary comfortable and worthwhile

A no-fuss diary template (each day split into "what I did / how I felt / stray thoughts"), a monthly-review process handed off to AI to generate automatically, and a visual system built specifically so writing and reading both feel good. The "stray thoughts" section can also be filled by a Telegram bot — fire off a note from your phone and it flows in automatically (see the companion repo [telegram-to-obsidian](https://github.com/mlyxz/telegram-to-obsidian)).

→ More in [docs/1_daily_writing.md](docs/1_daily_writing.md)

### 2 · Entity system — build a "life wiki" without breaking your writing flow

When a person, place, or book worth its own page comes up while you're writing, one hotkey builds the page in seconds and starts collecting every related record automatically. Exactly the SEY Coffee example above.

→ More in [docs/2_entity_system.md](docs/2_entity_system.md)

### 3 · Lifelog — turn scattered life data into charts you can read

Body weight, housework, coffee beans, the pet… log one quick entry and the system gathers them into trend charts and dashboards that answer "how have things been lately" and "when was the last time" whenever you ask.

→ More in [docs/3_lifelog_system.md](docs/3_lifelog_system.md)

### 4 · Working with AI — let AI maintain it, without overstepping

This system runs as well as it does because AI helps with the tidying, the monthly reports, and maintaining the structure. This part is about how to put AI inside a private notes system — letting it do the work while rules keep it out of anything private. Those rules live in a plain-text file called `CLAUDE.md`, placed next to the vault — this repo ships one you can copy and adapt as your own.

→ More in [docs/4_ai_collaboration.md](docs/4_ai_collaboration.md)

## Repo layout

```
.
├── snippets/   CSS for the Matisse visual system
├── scripts/    3 scripts — create entities, log lifelog events, fill in page info
├── docs/       design docs for each part (the "why" behind it)
├── examples/   examples you can open and try directly
│   ├── entity-case/        a mini-vault demonstrating entity auto-aggregation
│   ├── lifelog-dashboard/  a dashboard that renders out of the box (sample data included)
│   └── templates/          blank templates
└── CLAUDE.md   vault operating rules for AI
```

## Quick start

**Just want to see what it looks like?** No need to install anything — this page and the `docs/` folder both have screenshots, and the files under `examples/` are readable enough just by clicking through them on GitHub.

To actually run it, first install two Obsidian community plugins: [Dataview](https://github.com/blacksmithgu/obsidian-dataview) and [QuickAdd](https://github.com/chhoumann/quickadd). Then:

1. **See entities auto-aggregate.** Three steps:
   - open [`examples/entity-case/`](examples/entity-case/) as a new Obsidian vault;
   - with Dataview installed, go to its settings and turn on the *JavaScript Queries* toggle;
   - open `1 Entity/POI/SEY Coffee.md` in reading view.

   You'll see the bottom of the entity page automatically list the 3 diary notes that mention it.
2. **See a data dashboard.** Open [`examples/lifelog-dashboard/`](examples/lifelog-dashboard/) as a vault (Dataview required here too). `BODY PAGE.md` renders a full dashboard from 27 sample entries: stat cards, trend curves, a paginated table.
3. **Try the visual system.** Copy the `.css` files in `snippets/` into your own vault's `.obsidian/snippets/` folder, and enable them under Obsidian's *Appearance → CSS snippets* — best paired with the Baseline theme.
4. **Wire up the hotkey scripts.** Install the QuickAdd plugin, set up the 3 scripts following [docs/quickadd_setup.md](docs/quickadd_setup.md), and you'll be creating entities and logging data with hotkeys.

## Going deeper — reference docs

These are more detailed — **skip them by default, look them up when you need to**:

| Doc | What |
|---|---|
| [docs/folder_structure.md](docs/folder_structure.md) | the numbered top-level folder structure |
| [docs/data_conventions.md](docs/data_conventions.md) | conventions for data format, naming, and tags |
| [docs/entity_lifelog_reference.md](docs/entity_lifelog_reference.md) | the full field definitions for every entity / lifelog type |
| [docs/monthly_report_sop.md](docs/monthly_report_sop.md) | the monthly-report process (written for AI to read) |
| [docs/visual_system.md](docs/visual_system.md) · [docs/matisse_spec.md](docs/matisse_spec.md) | the Matisse visual system: overview + full spec |
| [docs/quickadd_setup.md](docs/quickadd_setup.md) | how to wire up the QuickAdd scripts |
| [docs/agent_log.md](docs/agent_log.md) | how the "agent log" mechanism works |

## Credits

- The visual system is layered on the **Baseline** community theme.
- Color logic borrows from Henri Matisse's chromatic system.
- [Dataview](https://github.com/blacksmithgu/obsidian-dataview) (with DataviewJS) by blacksmithgu.
- [QuickAdd](https://github.com/chhoumann/quickadd) by chhoumann.

## License

MIT — see [LICENSE](LICENSE).
