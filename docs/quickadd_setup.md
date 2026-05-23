# QuickAdd Setup

The entity system and the lifelog system both run on three small scripts —
`insert_entity.js`, `fill_entity_properties.js`, and `log_tracking.js` (in
[`../scripts/`](../scripts/)). They don't run on their own: they run *inside*
the [QuickAdd](https://github.com/chhoumann/quickadd) plugin, which is what
lets you trigger them with a hotkey while you write. This page is the one-time
setup that wires them up. It takes about ten minutes, and you don't need to
write any code.

> This guide picks up where the README Quick Start leaves off — that's where
> Dataview is installed (the scripts write DataviewJS blocks into entity
> pages, so it's required for those blocks to render).

## Step 1 — Install QuickAdd

QuickAdd is a free Obsidian community plugin.

1. Open **Settings** (the gear icon, bottom-left — or `⌘,` / `Ctrl,`).
2. Go to **Community plugins** in the left sidebar. On a brand-new vault,
   click **Turn on community plugins** first.
3. Click **Browse**, search for **QuickAdd**, then **Install** and **Enable**.
4. Close Settings.

## Step 2 — Put the scripts in your vault

QuickAdd can only run scripts that live inside your vault.

1. Copy the three `.js` files from this repo's [`scripts/`](../scripts/) folder.
2. Paste them into a folder *inside your own vault* — anywhere stable. This
   system keeps them in `7 System/Scripts/`.

They work as-is; no editing is needed to get started. (Customizing comes
later — see the last two sections.)

## Step 3 — Create the three macros

A "macro" is QuickAdd's wrapper around a script — it's the thing you bind a
hotkey to. You'll make one per script:

| Macro name | Script | What it does |
|---|---|---|
| Insert Entity | `insert_entity.js` | Create an entity page + drop a `[[wikilink]]` at the cursor |
| Fill Entity Properties | `fill_entity_properties.js` | Fill the frontmatter of an entity page that already exists |
| Lifelog | `log_tracking.js` | Log a lifelog event (body metric, housework, coffee bean, pet grooming, pet medical) |

> **Use these exact names.** The dashboard's `LOG BODY` button looks up the
> macro by the literal name `Lifelog` — a different name and the button does
> nothing. — Or you can change all of them by your preference.

For each of the three:

1. Open **Settings → QuickAdd** (left sidebar, under Community Plugins), and
   click **Manage Macros**.
2. Type the macro name into the box and click **Add Macro**.
3. Click **Configure** next to the macro you just added — a dialog opens.
4. In that dialog, open the step-type dropdown, choose **User Script**, and
   add it.
5. The new User Script step appears — select the matching `.js` file from the
   list QuickAdd shows (it lists the script files it found in your vault).
6. Close the dialog; it saves automatically.

When you're done the Macros list shows all three.

https://github.com/user-attachments/assets/a925e35c-03f0-4d18-afd9-39ae8ca8a661

*A 72-second recording of the macro setup end to end — useful if the clicks
above don't quite match what you see in your QuickAdd window.*

## Step 4 — Bind hotkeys

1. Open **Settings → Hotkeys**.
2. In the search box type `QuickAdd:` — each macro appears as
   `QuickAdd: <macro name>`.
3. Click the **＋** next to each and press the key combination you want.

Suggested:

| Suggested | Macro |
|---|---|
| `⌘⌥E` | Insert Entity |
| `⌘⌥L` | Lifelog |
| `⌘⌥⇧E` | Fill Entity Properties |

Now, mid-sentence, `⌘⌥E` pops the entity picker — pick a type, answer the
prompts, and the page plus the `[[wikilink]]` are created without leaving
your diary.

## Folder paths

The scripts write new files into fixed folder paths (`1 Entity/POI/`,
`2 Life/Lifelog/Body Measurement/`, and so on). Either:

- match your vault's folders to those paths, or
- edit the path constants at the top of each script (the `folders` block —
  see the next section).

Either way, the scripts create any missing folder automatically the first
time they need it.

## Customizing types & options

Each script has a clearly fenced `CONFIG` block at the very top:

```js
// ═══════════════════════════════════════════════════════════════
//  ✏️ EDIT THIS SECTION — no coding needed
// ═══════════════════════════════════════════════════════════════
```

Inside it are plain lists — entity subtypes, status options, currency codes,
folder paths. Add or change items by following the pattern already there
(e.g. add `"Brunch"` to a cuisine list). No JavaScript knowledge needed.

Everything below the `🚫 DON'T EDIT BELOW THIS LINE` marker is the script
logic — leave it alone unless you want to change how a script behaves.
