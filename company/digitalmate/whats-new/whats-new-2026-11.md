# What's New in DigitalMate — November 2026

November was the month DigitalMate stopped being a phone app with a server behind it and became a
system with named parts. The server split (v3.1) moved from diagrams into real components: a server
runtime, a mobile gateway, an agent service, a session store, a model gateway and a plugin gateway.
The two-bot design, **Hive**, went from review proposal to a merged, runnable path. And the phone app
shipped twice, with steadier history, better connection recovery and fewer stuck states.

About **6,200 commits** and **2,300 pull-request merges** landed in the repository this month. Most of
them are tests, contracts and documentation for the split. The product-facing changes are smaller and
more specific, and they are what this note focuses on.

*As of 28 November 2026, `main@2a357f051`. Sources: the repository, its release notes for v0.1.13 and
v0.1.14, the migration status page, and the issue tracker. DigitalMate is built by another team in the
company; this note is context, not our roadmap.*

## What DigitalMate is

DigitalMate is an AI assistant for HarmonyOS phones. You type a task, attach files if you need to, and
the assistant runs it in the cloud and streams back an answer you can read, edit and follow up. A
second tab is a feed of videos, articles and posts, ranked from sources you enable.

The repository holds both halves: the HarmonyOS client (`client/harmonyos/`) and the Python server
(`server/`). The server owns tasks, sessions, approvals, connected accounts and memory, and hands the
actual agent work to **WorkSwarm** (the company's agent platform, also published as JiuwenSwarm). One
execution of a task is called a **run**.

Two older paths still work and are kept for compatibility: **Orbit**, the separate engine DigitalMate
replaced on 30 October, and the **direct WorkSwarm chat** that existed before it.

---

# The big things

## 1. The server was split into six parts — [UPGRADE]

The target, called **v3.1**, replaces one large bridge process with named parts that each own one kind
of fact:

- **Server Runtime** — starts the parts, reports readiness, shuts them down.
- **Mobile Gateway** — who is calling, message normalisation, the phone's connection and push queue.
- **Agent Service** — owns a run: what it may do, when to ask, when to cancel, when it is finished.
- **Session Store** — the single writer for sessions, messages, revisions and receipts.
- **Model Gateway** — one place for model calls, provider differences, streaming and usage.
- **Plugin Gateway** — one place for tools, hooks and provider protocols.

In November the parts became separate packages with their own contracts and tests. The mobile gateway
became an independent wheel. The model gateway got a public `create` entry. Agent Service took over the
server process lifecycle and the registration of its RPCs (HS1, #1882), and the workspace store owners
were preregistered (HS2, #2009). The last week added the server runtime boot contract, the mobile
gateway handoff, the agent-service owner assembly and the ADX deployment seam.

**What this does not mean.** The production entry still refuses to start: it raises
`MissingProductionPiece` and names the pieces that no owner has supplied yet — `owner_build`,
`run_materials`, `tools` and `mobile`. A merge is not a deployment. The migration page says so
explicitly, and the device, image and HAP acceptance stages are still marked not run.

**A date that matters:** the migration's legacy-module inventory expires on **7 December 2026**. The
gate rejects stale entries after that, so the remaining cutovers have a real deadline.

## 2. One assistant became a quick one and a worker — [NEW]

Hive is the answer to a simple problem. One assistant handles every message, so while it runs a long
task, a new message waits — even "what are you doing?" has to wait behind the task.

The design splits the job:

- **Beebou** is the assistant you always talk to. It reads your message, the recent conversation and a
  small live view of running tasks, then answers at once, in your language, and says what it is doing
  about the request. It can check simple things with read-only tools, but it does not run long tool
  chains.
- **Bee** is a worker with its own identity, workspace and memory. Beebou hands it the jobs that need
  real work. An idle Bee can be archived; when it is needed again it returns as a new generation with
  the same profile and saved information.
- While a task runs, your next message can **steer** it, **queue** behind it, or **stop** it and send.

Hive2 merged on 15 November (#1421) and Hive3 on 16 November (#1605). By 19 November the number of
active Bee slots rose from 4 to 10 (#2073). The third week made the path behave like a product: Bee
replies stream as they are written, status reports are consumed independently, a Bee keeps its exact
harness binding across an upgrade, and an orphaned run is settled when its runtime exits.

**Status:** merged and testable, but still **off by default**. The production startup file enables no
Hive option; turning on results, turns or Bees is a separate deployment decision. The report path can
use a host-only report Bee that does not take one of your slots.

## 3. Connecting an account became its own system — [NEW]

Connecting an account used to be plumbing inside a feature. On 13 November the **connection
foundation** (#1176) made it a subsystem with one place responsible for each fact: authorisation,
connection state, stored credentials and task permission.

The first providers arrived the same week:

- **Feishu** — native account connection, group reading and summaries (#1142).
- **Gmail and Outlook** — authorisation hosted by Composio, with read-only access and limits (#1192).

The rule that makes this more than plumbing: **connecting an account is not permission to act.**
Outbound actions still pass their own confirmation, and provider tokens stay with the provider.

A background **mail pipeline** was also designed (called Signal): mail comes in, is normalised and
classified, and produces a result plus an outbox. It uses leases and completion receipts so a crashed
worker does not silently drop a message. It is still a candidate under review, not a production
boundary.

## 4. A report can come back as a card and a PowerPoint — [NEW]

A report goal can now produce two things: a **report card** in the phone conversation and a **PPT**
through Hive. Beebou can continue the conversation after the report arrives.

The report runs in a host-only, slotless report Bee, so it does not enter the Home conversation or take
one of the user's Bee slots (#1985, #2054, #2157). Report goals are merged; delivery still needs a
configured report Bee and a connected mail account.

## 5. The phone app got steadier — [UPGRADE]

The two November releases are mostly about not losing your place:

- **History** keeps your reading position while history syncs in the background, and cached history
  recovers instead of starting blank.
- **Connection recovery** distinguishes idle from waking, and keeps reconnect attempts inside one
  bounded budget instead of looping.
- **Weather and location** handle explicit-city questions and fall back when permission or the location
  lookup fails.
- **Plans and files** show plan state more clearly, handle output files, and delete them cleanly.
- **Chat details**: shorter intent acknowledgements, better model continuation, correct context-window
  propagation, and large tool results no longer break the turn.
- **Bee delivery**: file delivery recovers after a failure, and internal report turns no longer send
  duplicate replies.

Earlier in the month the app also regained **topics** (9 November, #942), added queued busy turns, fixed
long-text scrolling and back behaviour, corrected markup and full-width text rendering, and added
explicit validation for the wrong attachment type.

## 6. Two app updates, plus the build they replaced — [NEW]

| Version | Tagged | What it is |
|---|---|---|
| v0.1.12 | 14 November | The last build before Hive3; it does not contain Hive3. |
| v0.1.13 | 22 November, updated 24 November (build 10050) | Connection settings, Outlook first login, report dispatch and PPTX delivery, plan layout, HarmonyOS push registration, history fixes. |
| v0.1.14 | 27 November (build 10052) | Stable history position, bounded connection recovery, weather/location fallbacks, plan and file handling, model continuation, Bee file delivery. |

Both new builds are signed and verified, but **AppGallery availability is not confirmed**, and device
acceptance, full live end-to-end runs and store upgrade eligibility were **not performed** for these
builds. The release notes say this plainly.

---

# In the phone

![A mail summary on the phone: several accounts merged into one thread view](assets/digitalmate-mail.jpg)

*Connections in use: Gmail and QQ Mail merged into one mail thread, with a summary card. Captured from
the repository demos.*

![A payment approval card on the phone, before anything is sent](assets/digitalmate-payment.jpg)

*Approval stays explicit: the phone shows the recipient, amount and mode, and asks before opening
PayPal. Connecting an account is not permission to act.*

---

# Under the hood, in plain terms

A message becomes three things with short names:

- **M** is one submission from the phone.
- **S** is one product session — the conversation you return to.
- **R** is one execution of a task inside that session.

A second ordinary message can start a new run in the same session. An explicit follow-up binds to the
existing run. The store is the single writer for M, S and R, which is what makes recovery possible: if a
response is lost, the phone reconciles against the submission ID and a fresh snapshot instead of
guessing.

The split matters because each part can now fail, restart or be replaced on its own. It also means the
project can say precisely what is not ready: today the production composition is missing the owner
build and the mobile pieces, so it fails closed before it opens the listener.

![Agent Service and its neighbours: mobile gateway, delivery, session manager, store, backend, harness, HostAPI, registry, model gateway and plugin gateway](assets/digitalmate-agent-service.png)

*The component map from the repository. Purple boxes belong to this team, green to another owner, grey
are proxies. The Harness is where Beebou and each Bee run.*

---

# The numbers

| Thing | November |
|---|---|
| Commits | about 6,200 |
| Pull-request merges | about 2,300 |
| App releases | 2 (v0.1.13, v0.1.14) |
| Server work packages in the v3.1 tracker | 103 |
| Bee slots | 10, up from 4 |
| Migration gate expiry | 7 December 2026 |

---

# Still open

- **The split is not deployed.** The production entry fails closed on `owner_build` and `mobile`; a
  design, a merge and a deployment remain three different facts.
- **Hive is off by default.** The production startup enables no Hive option.
- **The mail pipeline is a candidate**, not a production boundary.
- **Report delivery needs configuration**: a report Bee and a connected mail account.
- **Device acceptance is not done** for the 0.1.13/0.1.14 builds, and AppGallery availability is
  unconfirmed.
- **The migration status page lags the code.** It was checked on 24 November; later merges need their
  own readback.

---

# What comes next

Only the first week of December is dated in the repository. Everything after that is inferred from
work in flight, and is labelled as such.

## December — dated

- **v0.1.15, due 1 December.** Open items in its milestone: a worker's final reply missing a direct source
  link to the user's input; weather waiting for device location before trying the online lookup; and
  Feishu login failing in 0.1.13 because the redirect is not adapted.
- **v0.1.16, due 3 December.** Open items: a retired worker and a new one with the same name both showing
  in Home; a message that has a reply but still shows "not confirmed delivered"; and two devices on one
  account fighting to reconnect.
- **7 December — old-code deadline.** The list of legacy modules expires. The remaining server-split work
  has to land or be explicitly re-scoped before then.

These dates are milestone targets, not release guarantees. The 0.1.13/0.1.14 notes show the team slips
builds when device checks are not done, which is the right behaviour.

Beyond the two builds, the tracker holds **RFCs, not dates**. The open ones are the best signal for
where December and January go:

- **Souvenirs memory (#3049)** — bring the personal-memory module from Orbit into Home, so a completed
  turn can write a fact, the next turn can recall it by meaning rather than exact words, and the user
  can see where it came from, correct it or forget it.
- **Queueing when workers are busy (#2254)** — when every worker is busy, queue the request in order
  instead of telling the user it failed.
- **Quick replies (#2944, #3112, #3120)** — confirm that Home accepted a message, and isolate a late
  reply so it cannot land in the wrong turn.
- **The server-split continuation set (#2562–#2576)** — mobile mail and Feishu reconciliation, memory and
  reminders, data import and rollback, plugin-gateway wiring, model and tool accounting, and the
  acceptance evidence for each.
- **Search budgets for workers (#3098)** — deferred on purpose. It is a known gap, not planned work.

An RFC means "we intend to do this and have written the shape down". It is not a commitment to a date,
and several of the server-split items depend on the same missing pieces that block the production
entry.

## January — not dated

No January plan is written down in the repository or the tracker. The work that is visibly unfinished
will still be the work in January:

- finishing the server split, including the two missing pieces that block the production entry, and the
  continuation work that depends on them;
- moving the second assistant from "merged and off" to a deployment that enables it, with report, queue
  and capacity behaviour proven on devices;
- landing personal memory (Souvenirs), so a preference survives a turn and can be corrected;
- closing the remaining phone bugs around delivery receipts, duplicate workers and multi-device reconnect.

Treat those as the likely continuation, not a commitment.

## Later — unknown

There is no public long-range roadmap. Two things are outside the repository's control: when the
HarmonyOS build reaches AppGallery, and when a deployment turns the new server and the second assistant on. Both are
release and operations decisions, not code milestones.

---

# See also

- [October 2026](whats-new-2026-10.md)
- [DigitalMate, explained simply](../overview.md)

