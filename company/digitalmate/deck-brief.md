# DigitalMate deck brief

A content plan for the November 2026 deck. This is the document to review before any PowerPoint is
built. It fixes the structure, the wording and the diagrams.

## Why this rebuild

The previous deck explained the product with simplified boxes and one component image. The repository
already contains a 16-slide English architecture deck and four entity diagrams. Those are the real
diagrams, and they carry far more information than a redrawn box. The new deck uses them at full size.

It also separates three things that were mixed together:

1. **The product** — what DigitalMate is and how it works.
2. **What changed in November** — the month's actual changes.
3. **What comes next** — the dated December work and the long-running roadmap.

Each part gets a divider, so a reader always knows which question the page answers.

One note on the month: this edition covers **November 2026**. The December releases live in Part 3. If
you want a December edition instead, the November note has to be updated first; the deck cannot invent
a month of changes.

## Source material

### Architecture deck (English)

`docs/assets/v31-server-migration/2026-11-11-architecture-and-ai-development.en.pptx` — 16 slides.

| Slide | Title | Use |
|---|---|---|
| 3 | v3.1 target architecture and component ownership | **Part 1** — the system map |
| 4 | Old module responsibilities are split and merged by owner | **Part 2** — what moved in November |
| 7 | A message is admitted durably first, then executed | **Part 1** — the message lifecycle |
| 8 | When continuing an existing session, the recovery material is chosen by state | **Part 1** — continue and recover |
| 9 | Tool results, Stop and the terminal state all link to the original Run | **Part 1** — how a run ends |
| 2 | The current default entry point uses the Bridge compatibility path | Not used; it describes the old default |
| 5 | 15 original work packages have passed migration acceptance | Not used; a status table, not a product diagram |
| 6 | The version is chosen at startup; the binding is saved when a session is admitted | Optional; can replace slide 8 if space is tight |
| 10 | The switch goes from the public contract to the real entry point | Not used; migration method |
| 11–16 | AI development rules | Not used; they are about how the team works, not the product |

### Diagram files in this folder

![Index of the 16 English architecture slides](assets/architecture/diagram-index.png)

The source deck has 16 slides: six product diagrams and ten status, method and AI-rules pages. All 16
are in `assets/architecture/source/` as `s01.png` … `s16.png`. The six the deck uses are:

- [01-target-architecture.png](assets/architecture/01-target-architecture.png)
- [02-migration-map.png](assets/architecture/02-migration-map.png)
- [03-message-flow.png](assets/architecture/03-message-flow.png)
- [04-session-continue.png](assets/architecture/04-session-continue.png)
- [05-run-end.png](assets/architecture/05-run-end.png)
- [06-version-binding.png](assets/architecture/06-version-binding.png)

### Detail deck (Chinese)

`docs/assets/v31-server-migration/2026-11-19-digitalmate-architecture-ci-refactor.pptx` — 22 slides.

Slides 4 and 7–12 cover Beebou/Bee and each component in detail (Server Runtime, Mobile Gateway, Agent
Service, Model Gateway, Plugin Gateway, HarmonyOS client). They are Chinese. They are a backup for
questions after the talk, not main pages.

### Entity diagrams

`docs/assets/feature-design/`:

- `agent-service-three-modules-component.png` — English component map (already used).
- `agent-service-three-modules-session-execution-er.png` — session, input, run and result.
- `agent-service-three-modules-memory-er.png` — memory entries.
- `agent-service-three-modules-context-history-er.png` — context and history.

The three ER diagrams are Chinese. The architecture deck's slides 7–9 already explain the same flows in
English, so the Chinese ERs stay as reference, not main pages.

### Product screenshots

`docs/assets/demos/`: mail aggregation, travel task, payment approval, memory. Used with English
captions.

### Text sources

- `whats-new/whats-new-2026-11.md` — the month's six themes, releases and open items.
- Release notes v0.1.13 and v0.1.14.
- GitHub milestones v0.1.15 and v0.1.16.
- RFCs #3049, #2254, #2944, #3112, #3120 and the v3.1 continuation set #2562–#2576.

## Design rules

- **Titles say what the page shows.** No "clever" lines. A title is a complete statement, e.g. "The
  server was split into six parts", not "One process became six".
- **No label-only bullets.** Each point is a sentence. If an item is "Two phones", it says what
  changed: "Two phones on one account no longer fight to reconnect."
- **No unexplained internal names.** `owner_build` gets a plain description next to it.
- **No defensive language.** The product pages explain the product. The status page states evidence;
  it does not apologise.
- **Diagrams are used as they are.** Architecture pages are full-bleed source slides so the text stays
  readable. They keep their own titles and source lines.
- **No cherry-picking.** Part 2 covers every headline theme in the November note. Part 3 lists the full
  open workstream set and names its source.

## Storyboard

### Cover

**1. DigitalMate — November 2026**
Subtitle: "The phone app, the server behind it, and what changed this month."
Visual: the mail and travel screenshots, side by side.
No product claims beyond the title.

### Part 1 — The product

**2. Part 1 — What DigitalMate is**

**3. One assistant, two halves**
Subtitle: "The phone keeps the conversation. The server keeps the run."
Body:
- The HarmonyOS app sends a task, files and approvals.
- The server owns sessions, runs, memory and connected accounts.
- WorkSwarm runs the agent loop and the tools.
Visual: the phone/server flow, with the mail screenshot.

**4. The six parts of the server**
Subtitle: "Each part owns one kind of fact, and talks to the others through a published contract."
Visual: architecture slide 3, full-bleed.
Callouts (short, bottom or side): Mobile Gateway authenticates; Agent Service owns the run; Session
Store is the single writer; Model and Plugin Gateways are the edges.
Do not redraw the diagram.

**5. A message is stored before it runs**
Subtitle: "A submission is admitted durably, then executed; a lost reply is reconciled, not guessed."
Visual: architecture slide 7, full-bleed.
Key sentence: "M is one submission, S is one session, R is one execution."

**6. Continuing a conversation**
Subtitle: "A live session reuses its state; an offloaded or archived session is rebuilt from confirmed
material."
Visual: architecture slide 8, full-bleed.

**7. How a run ends**
Subtitle: "Tool results, Stop and the final state all point back to the original run."
Visual: architecture slide 9, full-bleed.

**8. The assistant is split in two**
Subtitle: "A quick assistant answers at once; a worker runs the long task in its own workspace."
Body:
- Beebou answers in the conversation and says what it will do.
- Bee runs the mission with its own identity and memory.
- A new message can steer, queue or stop the running task.
Visual: a clean two-part diagram (native), because the repo deck has no single English Hive page.

**9. What a task looks like on the phone**
Subtitle: "A structured result you can act on, and an approval before anything is sent."
Visual: the travel and payment screenshots, side by side.
Body: two short captions only.

### Part 2 — What changed in November

**10. Part 2 — What changed in November**

**11. What changed in November**
Subtitle: "The server was split, a second assistant was added, and the app shipped two updates."
Three columns, each item a complete sentence:
- Server: "The server was split into six parts." / "Each part got a named owner." / "The old-code list
  expires on 7 December."
- Assistant: "Quick answers no longer wait for long tasks." / "A worker assistant was added for long
  tasks." / "Ten workers can run at once, up from four."
- Phone: "History keeps your place during a sync." / "Reconnecting now has a time limit." / "Two app
  updates shipped."

**12. The old modules were split by owner**
Subtitle: "Start-up, the phone protocol, sessions, execution and tools each moved to a named owner."
Visual: architecture slide 4, full-bleed.
This is the November change; Part 1 slide 3 is the target structure, and this page is the move.

**13. Connecting an account became its own system**
Subtitle: "Login, connection state, saved credentials and permission each have one owner."
Body:
- Feishu arrived on 13 November.
- Gmail and Outlook arrived on 14 November, read-only.
- Connecting an account is not permission to act; sending still asks.
Visual: the mail screenshot, plus a small three-step permission strip.

**14. Email can become a report and a PowerPoint**
Subtitle: "Mail becomes a report goal; the result comes back as a card and a deck."
Body:
- The report runs outside the conversation and does not take a worker slot.
- The user gets a report card, a PowerPoint file and a thread to continue.
- Delivery needs a configured report worker and a connected mail account.
Visual: a four-step pipeline (mail → goal → report worker → card + PPTX).

**15. Two app updates in November**
Subtitle: "v0.1.13 and v0.1.14, and the build they replaced."
Two columns, each item a full sentence:
- **v0.1.13, 22 November (build 10050):**
  - "Connecting an account now keeps its settings and bound model."
  - "Outlook now completes its first login and receives mail through the paired gateway."
  - "Report dispatch now delivers a PPTX and a phone preview."
  - "HarmonyOS push registration is now part of the build."
- **v0.1.14, 27 November (build 10052):**
  - "History now keeps your reading position while it syncs in the background."
  - "Reconnecting now separates idle from waking and stays inside one retry budget."
  - "Weather now checks the city you named and falls back when location fails."
  - "A plan's output files can now be opened and deleted."
- Footer: both are signed; AppGallery availability and device acceptance were not established for those
  builds.
Visual: a timeline 0.1.12 → 0.1.13 → 0.1.14.

**16. November in numbers**
Subtitle: "What the month's numbers show."
- 6,200 commits; 2,300 merges; 103 work packages; 10 workers.
- A weekly commit chart: 575 / 1,183 / 1,825 / 2,637.
- The chart measures activity, not deployment.

**17. What is not ready**
Subtitle: "What is not deployed, off by default, or not verified."
Four quadrants, each a complete sentence:
- Not deployed: the production entry still needs the owner build and the mobile pieces; no image or
  device check yet.
- Off by default: every option for the two-part assistant; the background mail design.
- Not verified: no device acceptance for 0.1.13/0.1.14; AppGallery availability.
- Dates: the old-code list expires 7 December; the status page is behind the code.

### Part 3 — What comes next

**18. Part 3 — What comes next**

**19. The next two app releases**
Subtitle: "Both are dated. Both are specific fixes."
v0.1.15, 1 December:
- "The final worker reply now links back to the message that asked for it. (#2936)"
- "Weather now checks the city you named before it asks the phone for a location. (#2873)"
- "Feishu sign-in now completes instead of stopping at the account page. (#2770)"
v0.1.16, 3 December:
- "A retired worker no longer appears twice in Home when a new worker has the same name. (#3004)"
- "A reply that arrived no longer shows 'not confirmed delivered'. (#2769)"
- "Two phones on one account no longer fight to reconnect. (#2742)"
Footer: both are app builds; a matching server change needs its own deployment.

**20. The server split must be finished by 7 December**
Subtitle: "The old-code list is a temporary exception. When it expires, the build rejects anything still
on it."
Left: the four inputs, each with a plain description:
- `owner_build` — the startup code that assembles a run.
- `mobile` — phone login, run permission and recovery.
- `tools` — the tools a run may call.
- `run_materials` — the context a run starts with.
Middle: 7 December — the exception expires; stale modules fail the check.
Right: build the image; run device and HAP acceptance; switch traffic and keep the rollback.
Footer: why the date — the list exists only while modules are being moved.

**21. The work after the releases**
Subtitle: "The five workstreams are the full open set in the tracker, not a selection."
Table, each row a full sentence:
- Assistant rollout: "Turn on the two-part assistant in a deployment, then prove results, turns,
  workers, reports and queueing on devices." No date.
- Personal memory: "The Souvenirs memory module writes a fact after a turn, recalls it by meaning, and
  shows where it came from so it can be corrected (#3049)." RFC.
- Queueing: "When every worker is busy, a new request waits in order instead of failing (#2254)." RFC.
- Quick replies: "Home confirms that it accepted a message, and a late reply cannot land in the wrong
  turn (#2944, #3112, #3120)." RFC.
- Server continuation: "The rest of the server split: phone mail and Feishu, memory and reminders,
  import and rollback, plugin gateway, model and tool accounting (#2562–#2576)." RFC set.
Timeline: 1 Dec, 3 Dec, 7 Dec, January, Later.
Footer: "Source: the full v3.1 continuation set (#2562–#2576) plus #3049, #2254 and
#2944/#3112/#3120. January has no dated plan."

## Coverage map

| November note section | Deck page |
|---|---|
| What DigitalMate is | Part 1, pages 2–3 |
| Server split | Part 1, pages 4–7; Part 2, page 12 |
| Hive / two-part assistant | Part 1, page 8; Part 2, page 11 |
| Connections and mail | Part 2, page 13 |
| Reports | Part 2, page 14 |
| Phone and reliability | Part 2, pages 9 and 15 |
| Releases | Part 2, page 15 |
| Still open | Part 2, page 17 |
| Numbers | Part 2, page 16 |
| December releases | Part 3, page 19 |
| 7 December cutover | Part 3, page 20 |
| Long-running work / RFCs | Part 3, page 21 |

Nothing in the note's headline sections is left without a page.

## What this deck will not do

- It will not re-draw the architecture in simplified boxes when the repo has a readable English
  diagram.
- It will not use label-only bullets like "Worker reply" or "Two devices".
- It will not present a cutover date without the reason.
- It will not call five selected items "the roadmap" without saying where the set comes from.
- It will not export a PDF.

## Open question

You said "what is new in December". I read that as the December release section in Part 3. If you want
the whole deck to be a December edition, the November note has to be extended to December first.

