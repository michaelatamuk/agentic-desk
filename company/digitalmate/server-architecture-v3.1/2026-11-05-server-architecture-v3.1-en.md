# DigitalMate / Server target architecture v3.1 — HostAPI and message flows

English translation of `foundation-HostAPI-v3.1.pdf` (2026-11-05, 12 pages). One-to-one: each page keeps
its title, its diagram labels and its closing notes. The original is a diagram deck, so labels are
rendered as lists in reading order.

---

## Page 1 — 01 / DigitalMate Server architecture

Boxes show ownership. Cross-component calls go through both sides' proxies; inside Agent Service,
module interfaces are used.

- Submit a message, answer a question, view run progress and artifacts — **Mobile**
- **Server Runtime** — the server startup entry; assembles the components in one process and opens the
  message entry once ready.
- **Mobile Gateway** — connection, authentication, event delivery.
- **Router** — message routing; chooses the session target and `ModelCall` / `AgentCall`.
- **Agent Service** — picks the concrete implementation by profile; saves the actual version binding
  when a session is created.
  - **backend inside Agent Service** — loads the Harness and coordinates each turn.
  - **Registry** — implementations, capability declarations, version compatibility.
  - **HostAPI** — `context.read` / `commit`.
  - **Session Manager** — decides Live / calls back material; supplements, answers, run-level cancel.
  - **Harness · replaceable business logic** — `models.call` / `tools.call`; commits revisions through
    the Store; publishes the terminal state after persistence.
  - **Context Engine, agent loop and RAM execution state**.
  - **Session Store** — SQLite: sessions, messages, revisions, bindings and recovery material.
  - **Artifact management** — registers artifacts, associates tasks, controlled reads.
- **Model Gateway** — single model call, provider adaptation and model output stream.
- **Plugin Gateway** — hands bound external calls to the corresponding provider.
- **External providers** — Model Gateway connects models; Plugin Gateway connects Memory, mail,
  calendar or MCP providers.

Reading order: pages 02–09 cover read/write, reasoning, tools and recovery scenarios; 10 startup
assembly; 11 component calls; 12 inside Agent Service.

Footer: DigitalMate / Server target architecture v3.1 / 2026-11-05 · 01 / 12.

---

## Page 2 — 02 / Where HostAPI triggers the Memory hook

The Harness decides what to do next. When the backend executes a HostAPI operation, it triggers the
corresponding hook according to the session binding. The Memory policies below are enabled as needed.

| Operation entry | Time and handling inside the backend | Observable result of this operation |
| --- | --- | --- |
| `context.read` | Determine S and the target revision before reading. | Harness receives the input at the specified revision. Session Manager reads the Store or returns a live reference. Ordinary reads need no Memory callback. |
| `context.commit` | Decide the meaning of the change before committing. | Session Manager commits by revision. If `kind=compact`, first deliver the range to be removed; ordinary writes may skip the pre-compaction hook. Then decide whether to accept the commit. |
| `models.call` | Before sending to the Model Gateway. | This model input may include recalled results. Recall by policy (first reasoning, tool result, …); place compliant fragments into the current request within budget. Gateway returns text or a tool call. |
| `tools.call` | Before tool dispatch, after result pairing. | The result carries the original `tool_call_id`. Validate capability and permission, dispatch through the Plugin Gateway; later reasoning may trigger targeted recall as needed. The result hook may mark topics to recall for the next reasoning step. |
| Archive restore / turn commit | Lifecycle is triggered by the backend. | Restore contributions enter the first reasoning step. Add contributions per the Manager's `archive_restored` plan; post-commit learning may complete asynchronously. After the final turn commit, deliver `turn_committed`. |

Triggering and scheduling: Memory hooks are invoked through `AgentService.proxy → PluginGateway.proxy`;
the Registry supplies the declaration. When the model itself chooses `memory.search`, it goes through
`tools.call`.

When Memory is off, operations continue directly. An external Harness must execute the corresponding
steps through HostAPI to provide the same hook semantics.

Footer: 02 / 12.

---

## Page 3 — 03 / No third parties · the two paths of New

One `message` is the unified input. The Router decides the session ownership and the execution mode
once.

`Mobile → Mobile Gateway → Router → Agent Service`

`New`: the backend creates S through the Session Manager and persists the binding, the user message and
the `run_id`.

**ModelCall / quick answer**
- Assemble this turn's input.
- The backend reads the new session's first message.
- One reasoning step: prepare and issue the request.
- The backend sends the request through the Model Gateway and receives the output.
- Get the answer; complete this turn.
- Output fragments are associated with this turn's `run_id`.

**AgentCall / default Harness**
- Open the execution state for the first time.
- The backend calls `Harness.run`, delivering S and the HostAPI.
- The Harness takes input via `context.read`, then calls `models.call`.
- The Harness calls `context.commit` as needed and returns this turn's result.
- Session Manager commits the answer; the host returns the result.
- Output fragments return through Router and Mobile Gateway to Mobile; after the final record is
  committed, the run's terminal state is published.

Boundaries and outcome: the same session can switch between fast and slow paths on later messages. The
installation package and capability set are fixed by the session binding. The no-third-party scenario
uses distribution components; Memory, mail and calendar are not enabled.

Footer: 03 / 12.

---

## Page 4 — 04 / No third parties · Continue(S) hits Live

The user asks: "condense the earlier plan into three points." Mobile enters the Router through the
Mobile Gateway; the Router selects `AgentCall + Continue(S)`.

Lanes: backend / HostAPI · Session Manager · Harness · Model Gateway.

- Continue S; record the message and `run_id`.
- Live: return a valid `runtime_handle`.
- Enter the run (this turn's HostAPI).
- `context.read(S, revision)` — the backend resolves the current context through the Manager; the
  Harness reuses the original RAM execution state and updates the model input with this turn's message.
- `models.call` (this turn's input) — a single reasoning step.
- Model output → Harness.
- `context.commit` (this turn's changes) — commit the changes and the final answer.

Execution notes: on completion, return through Router → Mobile Gateway → Mobile. If the Router chooses
`ModelCall`, the backend reads the necessary history and calls the model directly. If the original
handle has been unloaded, resolve S's state again; keep the same run's admission record.

Footer: 04 / 12.

---

## Page 5 — 05 / No third parties · recall from Offloaded

Same entry as before: the Router returns `AgentCall + Continue(S)`. S keeps the original product session
identity; the Harness is assigned a new runtime handle.

Lanes: backend / HostAPI · Session Manager · Session Store · Harness.

- Resolve S and the original binding.
- Read state and revision.
- Full context reference, revision number.
- Offloaded recovery plan.
- Offloaded: the context was saved in full; skip the default Memory recall and keep the recorded tool
  results.
- Enter the run; deliver this turn's HostAPI.
- `context.read` (target revision).
- Return the full context via Manager / Store.
- `models.call` → Model Gateway.
- After obtaining the answer, `context.commit`.

Execution notes: the backend commits this turn's result through the Manager and returns through Router
and Mobile Gateway. The new handle is attached back to product session S. Persist recoverable content
before unloading, then release RAM. Recovery of in-flight actions additionally needs an explicit state
contract.

Footer: 05 / 12.

---

## Page 6 — 06 / No third parties · recall from Archived

Same entry as before: the Router returns `AgentCall + Continue(S)`. S keeps the original product session
identity; the Harness is assigned a new runtime handle.

Lanes: backend / HostAPI · Session Manager · Session Store · Harness.

- Resolve S and the original binding.
- Read state and revision.
- Summary, coverage range, subsequent increments.
- Archived recovery plan.
- Archived: the backend checks the `archive_restored` declaration; there is no subscriber in this case,
  so it continues directly.
- Enter the run; deliver this turn's HostAPI.
- `context.read` (target revision).
- Return the summary and increments via Manager / Store.
- `models.call` → Model Gateway.
- After obtaining the answer, `context.commit`.

Execution notes: the backend commits this turn's result through the Manager and returns through Router
and Mobile Gateway. The new handle is attached back to product session S. The archive summary is a lossy
representation; the model uses only the summary, subsequent increments and the current input.

Footer: 06 / 12.

---

## Page 7 — 07 / Mail and calendar · from registration to availability

Static installation packages support integration without recompilation. This version takes effect by the
next-start reading of the profile and the new-session binding rules.

Lanes: install / configuration entry · Registry · host / profile · Plugin Gateway.

- Register the mail and calendar packages, versions and capability declarations.
- Validate the result and optional versions.
- The profile selects both packages and the Connector.
- On the next start: the host resolves the selected profile and checks the execution location, tool
  contracts, adapters and account access conditions.
- Resolve compatible capabilities and component versions.
- Tool descriptions, hook declarations, execution targets.
- Prepare the mail and calendar execution bindings.
- Binding ready / explicit failure.
- New session: write the profile revision and selected versions into the Store. Existing sessions keep
  their original binding.
- Obtain the visible tools by S's binding: `mail.search` / `calendar.free_busy`.

Execution notes: after tools enter the session menu, execution is still validated against the account
scope the user authorised. Pure Skills can be assembled inside the host. Registration or preparation
failures report the concrete reason; a combination that is not ready is not used as the effective
configuration of a new session.

Footer: 07 / 12.

---

## Page 8 — 08 / Mail and calendar · dual-tool asynchronous queries

The user asks: "find the topics in customer email and list tomorrow's openings." The two reads are
independent; the final combined answer depends on both results.

Lanes: Harness · backend / HostAPI · Model Gateway · Plugin Gateway.

- `models.call` (task + two tools).
- One tool-selection step.
- Return two tool calls to the Harness.
- `tools.call × 2`; the host assigns A and B.
- Submit A (mail) / B (calendar) concurrently.
- Accept A and B separately; hand the receipts to the Harness.
- The two Connectors execute independently. `Accepted` only means admitted; the original tool calls are
  closed by agreement, and completion events are associated by `action_id`.
- B finishes first: list of openings.
- A finishes later: mail topics.
- Safely deliver A's and B's results.
- `models.call` to summarise → commit → return.

Execution notes: one run may have several background actions; before both results arrive, only
independent work may proceed. If a tool returns its result directly, the ordinary tool-result path may
be used. The host associates and de-duplicates by S / `run_id` / `action_id`. Safe delivery of
completion events and restart recovery must be verified per Harness.

Footer: 08 / 12.

---

## Page 9 — 09 / Mail and calendar · two kinds of recall

The same user opens S again and asks: "what was the topic we discussed last time? check the latest
openings again." Mail and calendar are already bound to S.

- The Router selects `Continue(S) + AgentCall`.
- Session Manager reads S's original profile and capability versions and decides whether the full
  context or the archive summary is available.
- Offloaded / full context — recovery material.
- Archived / summary — recovery material.
- Read the full context and completed tool results via HostAPI. / Read the summary and the increments
  after its coverage range.
- Create a new runtime and run the recovery policy.
- Reuse the historical topic; do not replay the old mail query.
- The backend calls the bound recovery hooks; if both plugins only provide tools, skip them.
- Query the latest openings for this turn's request / choose tools by missing information.
- The model may select `calendar.free_busy` directly and query mail as needed. If the summary lacks the
  topic, query mail and the latest calendar concurrently.
- Both paths complete tool calls, reasoning and commit through HostAPI.
- Plugin Gateway returns tool results; when dependencies are ready, generate the answer, and Session
  Manager records the result and returns it.

Boundaries and outcome: archiving itself never automatically queries mailbox or calendar. If Memory is
enabled separately, its `archive_restored` contributions enter the first reasoning step of the Archived
path. Existing query results may serve as historical evidence; when "latest" is requested, read again.
Concurrency and result association for background queries are covered on page 08.

Footer: 09 / 12.

---

## Page 10 — 10 / Server Runtime startup assembly

Read the arrows from top to bottom. Session identity and this turn's HostAPI are created after the
request arrives.

- The deployment platform starts Server Runtime.
- A single process carries Router, Agent Service and Gateways.
- Server Runtime creates the components and connects the proxies: Mobile Gateway → Router → Agent
  Service; Agent Service can access both Gateways.
- Agent Service opens the Store and resolves the profile.
- The Registry provides optional versions; the host resolves and checks the selected workflow, Harness
  and plugin combination.
- Agent Service assembles the selected implementations: load the Harness, prepare tool and hook
  bindings. If any required item fails to prepare, report the component and reason.
- Open the message entry once ready.
- Creating a new S records the actual effective binding; only when entering `AgentCall` is the
  run-scoped HostAPI provided.

Registration, assembly and session binding are three distinct moments. Existing sessions continue to
resolve by their recorded versions.

Footer: 10 / 12.

---

## Page 11 — 11 / Component calls of one message

The six main axes are on the same level. Adjacent components call through their own proxies; arrow
direction distinguishes request from return.

Axes: Mobile · Mobile Gateway · Router · Agent Service · Model Gateway · Plugin Gateway.

- User message.
- Authenticated message.
- `New / Continue(S)` and the execution path.
- Agent Service accepts this turn. The example below uses `AgentCall` querying a calendar; internal
  calls are on page 12.
- Request one reasoning step.
- Return a calendar tool call.
- Dispatch the calendar query.
- Return the corresponding openings.
- Reason again with the tool result.
- Return the answer.
- Only after Agent Service commits the final answer and the turn result is the success terminal state
  published.
- This turn's result.
- Return along the call chain.
- Deliver the final answer.

`ModelCall` fast path: Agent Service reasons once directly through the Model Gateway, then commits and
returns. In this example the tool returns its result immediately; the case where admission and
asynchronous completion are separate is on page 08.

Footer: 11 / 12.

---

## Page 12 — 12 / Enlarging Agent Service from page 11

All five axes are inside Agent Service. The backend axis executes the loaded business logic; the same
proxy carries both entry and exit.

Axes: `AgentService.proxy` · backend (Harness loaded) · Session Manager · Session Store · HostAPI.

- Message and routing choice.
- Accept this turn.
- Save the user message and its run association.
- Persisted.
- The accepted S / run.
- Enter `Harness.run`: the business logic decides the next step. The Manager's recovery plan is used
  inside the host.
- `context.read`.
- Resolve this turn's material.
- Material at the specified revision.
- Return this turn's input.
- `models.call` / `tools.call`.
- Apply binding policy and call the corresponding Gateway.
- Results return to the Harness along the original call chain. `context.commit` as needed, persisted via
  Manager / Store; the run returns the answer.
- Commit the final answer.
- Write the answer and the turn result.
- Only after the final write succeeds: Store → Manager → backend, and the host publishes success through
  the proxy; if the write fails, success cannot be published.
- Stop locks onto the message last sent at the moment of the click. The message first belongs to the
  session; the host stops only the run that accepted it; concurrent runs and later messages continue.

Footer: 12 / 12.
