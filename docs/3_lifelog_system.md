**English** · [中文](3_lifelog_system.zh.md)

---

# Lifelog System

## Background

Some things in my life are events, not entities. And their only record of existence is memory — easy to lose.

- *When did I last wash the bedsheets?*
- *When did the pet last get deworming?*
- *What was my weight trend over the last six months?*

I used to write these into daily entries. They were findable — barely — but un-aggregatable. I couldn't simply ask "show me weight over time" or "when was the last deep cleaning" without manually scrolling the diary or searching. The data was there, but invisible.

## The Design

Lifelog = a structured event layer, separate from the diary.

Each entry is a tiny note with structured frontmatter and **no body**. A single entry doesn't carry much value on its own — the value comes from aggregating them later.

## Five Types

This is how I currently use it — but lifelog is entirely personal; adjust it to whatever your own life actually needs recorded.

| Type | Folder | What it logs |
|---|---|---|
| Body Measurement | `2 Life/Lifelog/Body Measurement/` | weight, body fat, muscle, metabolism |
| Housework | `2 Life/Lifelog/Housework/` | laundry / deep cleaning / gear maintenance |
| Coffee Beans | `2 Life/Lifelog/Coffee Beans/` | roaster, roast level, dates opened/finished |
| Pet Grooming | `2 Life/Lifelog/Pet Grooming/` | grooming type, location, price |
| Pet Medical | `2 Life/Lifelog/Pet Medical/` | clinic, diagnosis, medications, claim |

All logged via [`../scripts/log_tracking.js`](../scripts/log_tracking.js) — one QuickAdd macro picks the type and prompts for the relevant fields. The same script can be embedded in the matching dashboard (see below), so you can log new data right where you read the results and trends — which is where the instinct to do it actually arises.

For the full field definitions of each lifelog type — every field, option list, and filename rule — see [`entity_lifelog_reference.md`](entity_lifelog_reference.md).

## Closing the loop: dashboards

A lifelog is worthless if you only write into it. The other half is visualization — without it, you're just doing data entry.

[`../examples/lifelog-dashboard/BODY PAGE.md`](../examples/lifelog-dashboard/BODY%20PAGE.md) is the reference dashboard, built on the same design system as the rest of the vault: pure DataviewJS, reads from `2 Life/Lifelog/Body Measurement/`, and renders:

- A stat grid with trend badges (up / down vs. the previous reading)
- A `1M / 3M / ALL` range filter
- Six line charts
- A paginated all-records table
- A `LOG BODY` button that triggers a new entry via QuickAdd, closing the read→write loop

![BODY PAGE dashboard rendered in Obsidian](../assets/lifelog.png)

*`BODY PAGE.md` rendered — the stat grid with trend badges, the `1M / 3M / ALL` filter, and the six line charts.*

In the source vault the other lifelog types follow the same pattern — HOUSEWORK PAGE (last-time tracking for "should I wash the bedsheets again"), GEAR PAGE, MEDIA PAGE, and so on. The public repo only ships BODY PAGE as the reference; the rest share the same shape and read from their own lifelog folders.

The key point: a dashboard has to be shaped around the need — each one surfaces the specific question its underlying data exists to answer. Body data → trend over time. Housework → time since last instance. Media → status board. The lifelog folder is just data; the dashboard is what makes it knowledge.
