> **Superseded.** The chapter/poster model below was abandoned; the site is now a single year record. Kept for the record, not as a plan.

# Portfolio design

## What the page is

A one-shot portfolio: a reader scrolls once and comes away knowing what was built in 2026, where it
lives, and that it is more than a list of tickets. Seven chapters, each opening with a large numeral
and one plain sentence, followed by posters.

## Chapters, and the feeling each should give

openJiuwen is an ecosystem, not a product. The page names the three products I worked on, and keeps
the order of the stack: **Agent Core** is the ground, **Agent Studio** and **JiuwenSwarm** are
products built on it.

| Chapter | Holds | The feeling it should give |
|---|---|---|
| **01 · Agent Core** | Failure analysis, Failure fixes, Multi-rollout and Best-of-N, Team verification, Skill recommendation, Trajectory capture, MCP Integration, REST API, Browser Automation, File Transfer (FTP/FTPS/SFTP) | "He built the ground everything else stands on." |
| **02 · Agent Studio** | Workflow Import & Export, Plugin Marketplace, Scheduled Triggers, Browser Automation, File Transfer (FTP/FTPS/SFTP), Connect, Studio fixes, MCP Integration, REST API, Evaluation System | "He built the workshop where agents are made." |
| **03 · JiuwenSwarm** | TraceHound, Evaluation System, Usability Review, Live agent activity, Failure fixes, Team verification | "He made an agent you can trust." |
| **04 · Surfaces** | IDE plugins, Browser extension, JupyterLab integration, SDKs, BeeChat, VibeStudio | "It meets developers wherever they work." |
| **05 · Products** | HOPA, CoachMe, LAIX, DigitalMate Web, openJiuwen Works, TripWise, StudyRoom, Demo applications, Engram, Pattern, Scout, OpenCode Mobile | "And then he shipped things people want." |
| **06 · Research** | Self-evolving skills (SAGE / Hermes), Self-healing, Thalamus, SkillForge, SkillTend, Plugin architecture, Knowledge base, Agentic briefings | "He is building what comes next." |
| **07 · In the field** | Future of AI 2026, AAIF working groups | "He takes the work outside the building." |

The Holds column lists the exact poster names in `inventory.md`; adding an item there means adding it
here. The feeling is a constraint, not decoration: the chapter opener, the poster images and the
one-line descriptions all have to serve it. A poster that does not support its chapter's feeling
either moves to another chapter or leaves the page.


## Page anatomy

1. **Hero** — name, one line of positioning, one line of scope ("OpenJiuwen, the agent, the surfaces,
   the products, the research").
2. **Chapter opener** — numeral, title, a single sentence, nothing else.
3. **Poster** — image, name, one sentence, meta line. Posters sit in a grid on desktop and a single
   column on mobile; the first poster of a chapter may run full width.
4. **Chapter close** — one line that hands over to the next chapter.
5. **Footer** — name, one line, links.

Poster anatomy:

```text
[ image or mark ]
Name
One sentence that says what it is and why it matters.
2026 · where it lives · status
```

## Visual directions (choose one)

### A · Night studio

Near-black canvas `#0a0b0d`, warm off-white type, one acid accent, huge chapter numerals, full-bleed
posters with device frames, kinetic display type, subtle grain, scroll-triggered reveals, sticky
chapter rail. Cinematic; reads like a 2026 product launch.

### B · Contact sheet

Warm paper, but built as a photographic contact sheet: overlapping screenshots, large index numbers,
a colour block per chapter, no rules and no tables. Editorial without resembling an index page.

### C · Broadcast

Dark with electric gradients, full-bleed stills from the demos, a running marquee of project names,
video-first posters. Loudest of the three.

None of the three reuses the layout of the reference site (light paper, hairlines, two-column table).

## Assets

Real screenshots, pulled from the repos and live demos:

| Source | What to take |
|---|---|
| HOPA repo | demo frames, app screenshots, the 62-second demo still |
| CoachMe repo | analysis frames, pose/motion maps, report screenshots |
| Demo sites | GeoResponse, CUE, RootCause, RECALL stage views |
| IDE work | JetBrains and VS Code panel screenshots |
| TraceHound | trajectory view, analysis report |
| LAIX | benchmark output, decision record |
| Engram, Pattern, Scout | app screenshots |

If an image would overclaim (unmerged work, unfinished UI), use a mark or a typographic block instead.

## Stack

Plain HTML, CSS and a small amount of JavaScript. No framework, no build step; opens from disk and
deploys as static files. One `index.html` if the page stays single; a page per flagship project if not.

## Open decisions

1. Direction: A, B or C.
2. Depth: one long page, or the same plus five detail pages (HOPA, CoachMe, LAIX, IDE, Works).
3. Whether real screenshots are allowed, or the page stays typographic.
4. Where it is published: GitHub Pages, Cloudflare Pages, or private until reviewed.
