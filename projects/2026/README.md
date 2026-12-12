# 2026

A record of one year's work, not a portfolio. The site says what the year contained; it
does not make a case for the person who did it. That distinction decides everything below.

## Status

- **Index** — built and live: one page, two parts and a coda, 46 entries in nine groups (see "Shipped structure")
- **Grouping** — by what the work touched: six capability groups. The product an entry lived in is a label on the line, not a heading.
- **Pages** — two exist: HOPA, CoachMe. The rest are single lines.
- **`inventory.md`** — the source inventory; still uses the older seven-chapter split
- **`design.md`** — superseded; describes a rejected chapter/poster model

## Where the site lives

| What | Where |
|---|---|
| Source on disk | `C:\Workspace\openjiuwen-trc\site` |
| Git | `github.com/michaelatamuk/michaelatamuk.github.io` (`main`) |
| Root | `https://michaelatamuk.github.io/` — lists the years |
| This year | `https://michaelatamuk.github.io/2026/` |
| Local preview | `http://localhost:8080/2026/` |

## Layout

```
site/
  index.html      the year list
  style.css       one small stylesheet for the root
  robots.txt      disallow all
  2026/
    index.html    the year
    style.css     the year's own stylesheet
    assets/
    hopa/  coachme/
```

A year is self-contained: its own stylesheet, its own assets, its own copies of the pages.
Editing 2027 must not change 2026, so nothing is shared across years except the root list.
Duplication is the price of a record that stays put.

Every page carries `noindex, nofollow`, and `robots.txt` disallows everything. The site is
shareable by link, not discoverable.

## Shipped structure

1. **OpenJiuwen Harness** — what runs the work · when it fails · evidence · tools · where it is reached · what it knows. Each line names where it lived: Core, Studio, JiuwenSwarm, Channels or Research.
2. **On top of it** — Phone Personal Agent · Systems · Layer · Agentic apps
3. **In the field** — conference, standards work, knowledge base, briefings

Each entry is one line: a name, and what it is in plain words. Depth lives on project pages,
and only entries worth a story get one. The page ends with a short note saying what it is —
a year is not a shortlist.

## Standing rules

- **No portfolio framing.** No "hire me", no capability claims, no ordering by impressiveness.
- **One year, frozen.** The record is written once and then left alone.
- **Plain description over cleverness.** If a reader needs a second sentence to understand
  the first, rewrite it.
- **Name, what it is, where it lives** — every entry answers all three.
- **No invented names or numbers.** Counts only where they are real.

## Relation to the rest of the repo

The year spans everything, so it duplicates no folder. Where a deeper write-up exists, the
site links to it: `projects/openjiuwen/` for the platform work,
`projects/openjiuwen/channels/overview.md` for the surfaces, `projects/middleware/` for LAIX
and Cortex, and `company/` for products built elsewhere.
