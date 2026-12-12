# Portfolio

A personal portfolio site for the 2026 work: what was built, where it lives, and what it does.
The site itself is the public artifact; this folder is its source of truth.

## Status

- **Content inventory** — complete, see `inventory.md` (grouping below is what shipped; `inventory.md` still uses the older chapter split and needs aligning)
- **Design** — chosen and built: one index page, nine groups, harness first. `design.md` still describes the rejected chapter/poster model
- **Build** — the index is built; two project pages exist (HOPA, CoachMe); the rest of the pages are not written

## Where the site lives

| What | Where |
|---|---|
| Source on disk | `C:\Workspace\openjiuwen-trc\portfolio` |
| Git | `github.com/michaelatamuk/portfolio` (`main`) |
| Hosted | `https://michaelatamuk.github.io/portfolio/` |
| Local preview | `http://localhost:8080/` |

## Files

| File | Contents |
|---|---|
| `inventory.md` | Every item in the portfolio with a plain description and where it lives |
| `design.md` | Visual directions, page anatomy, poster format, assets and stack |

## Shipped structure

One page, no hero, no chapters. Two parts and a coda:

1. **OpenJiuwen Harness** — Core · Studio · JiuwenSwarm · Channels · Research
2. **On top of it** — Phone Personal Agent · Systems · Layer · Agentic apps
3. **In the field** — conference, standards work, knowledge base, briefings

Each entry is one line: a name, and what it is in plain words. Depth lives on project
pages, and only entries worth a story get one.

## Relation to the rest of the repo

The portfolio is personal and spans everything, so it duplicates no folder. Where a deeper
write-up exists, the site links to it: `projects/openjiuwen/` for the platform work,
`projects/openjiuwen/channels/overview.md` for the surfaces, `projects/middleware/` for LAIX and
Cortex, and `company/` for products built elsewhere.

## Rules

- Every entry answers three things in one glance: **name**, **what it is**, **where it lives**.
- No numbers as headlines. Counts may appear in the meta line, never as the promise.
- Descriptions are literal. If a reader needs a second sentence to understand the first, rewrite it.
