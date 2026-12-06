# Agentic App Build Playbook

**Status:** living document, first edition 2026-12-05  
**Audience:** anyone starting the next agentic app on this stack  
**Purpose:** make the next build start from a proven architecture instead of rediscovering it. The domain will change; the base should not.

This is not a product spec. It is the order of work, the decisions to make before code, the contracts that keep an agentic app honest, and the traps that cost time in the first build.

Use it in three ways:

1. Read sections 1–3 before writing any code or plan.
2. Follow the build order in section 14.
3. Copy the checklists and templates in sections 15 and 17 into the new repository.

---

## 0. The one-page summary

Build the product around **missions**, not screens.

- The **agent owns the loop**: it plans, chooses tools, reads observations, asks for missing information, recovers from tool errors, and explains what it did.
- The **runtime is openjiuwen** (`ReActAgent`, rails, interrupt/resume). Pin it, prove the import in the project venv, and never replace it with a hand-rolled loop because of a version or module-path problem.
- A **deterministic kernel owns correctness**: scoring, parsing, state machines, validation, permissions, approvals, hashes, audit, IDs, calculations, persistence.
- A **human owns irreversible decisions**: sending, submitting, publishing, deleting, paying, legal/medical/financial judgement.
- Every factual statement that reaches the user or an artifact must be **evidence-linked** or marked unverified.
- Every outbound action must be **approval-gated and hash-bound** to the exact payload the human saw.
- Measure **default-path ownership**, not the number of tools or buttons. A deterministic button wrapped in an agent call is agentic theatre.
- Build one vertical slice end-to-end first: one mission, three to six tools, one approval, one artifact, one trace, one test. Then widen.

If the next project follows only this page, it should avoid the largest rewrites.

---

## 1. Project decision sheet

Fill this before planning, coding, or choosing a framework. Keep it in the repository as `docs/decisions/project-sheet.md`.

| Question | Answer for this project |
|---|---|
| What job is the user hiring the product to do? | |
| Who is the user, and what do they already trust? | |
| What are the top three outcomes the product must produce? | |
| What is irreversible, outbound, costly, or legally sensitive? | |
| Which decisions need judgement across ambiguous input? | |
| Which decisions have one correct answer and must be deterministic? | |
| What data is sensitive (PII, health, finance, employment, minors)? | |
| Local-first, single-tenant hosted, or multi-tenant? | |
| Which runtime and model capability are required? | |
| What is explicitly out of scope for v0? | |
| What is the definition of done for v0? | |
| What would make us stop or change direction? | |
| What are the three metrics that prove the agent is useful? | |

### 1.1 Non-negotiable decisions

Write these down and do not revisit them mid-build without a recorded reason:

- **Runtime and Python version.** Pin the runtime. Do not support two runtimes in v0.
- **Agent runtime is openjiuwen.** Pin `openjiuwen>=0.1.21,<0.2` and Python 3.12/3.13. Before planning, prove the import in the project venv (`from openjiuwen.core.single_agent import ReActAgent`) and record the resolved module path. Do not replace openjiuwen with a hand-rolled ReAct loop because the installed version is old or the module path moved: fix the environment, or record a human-approved exception in the decision log.
- **Model provider and tool-calling model.** Prove tool calling before building UI.
- **Local vs hosted trust boundary.** This changes auth, storage, logging and approvals.
- **Human approval points.** Decide before the first outbound tool exists.
- **Data model ownership.** One composition root; no hidden global state.
- **What the agent must never do.** Shell, filesystem, browser, payments, deletion, sending.

### 1.2 Kill criteria

Define them before the demo, for example:

- tool correctness below a threshold on a small eval set;
- the project silently replaces the pinned openjiuwen runtime with a hand-rolled loop;
- a prompt injection reaches an outbound tool;
- an approval can be reused for a changed payload;
- the agent cannot recover from a tool error without corrupting state;
- cost per successful task exceeds the product's value.

### 1.3 Stop planning after the decision sheet

The first build lost time by rewriting the plan instead of testing the risk. Do not repeat that.

- Timebox the decision sheet and journey map to **half a day**. If it is longer than ten pages before the runtime spike, stop and spike.
- The plan is allowed to change after evidence from code, a live model, or a user test. It is not allowed to change because it sounds better on paper.
- Record every architecture change in the decision log (section 20) with the evidence that caused it.
- Build the vertical slice in section 14 before writing a second plan. A working mission teaches more than another architecture document.
- Prefer a small, boring, testable design over a comprehensive one. Add complexity only when a concrete failure demands it.

The rule: **plan the boundaries, spike the unknowns, then build the spine.** Do not plan the whole product before proving the runtime.

---

## 2. The agentic/deterministic boundary

The most expensive mistake is not choosing the wrong model. It is putting judgement and correctness in the same place.

### 2.1 The decision tree

For every user-facing step, ask in order:

1. **Is it irreversible or outbound?**  
   → Human approval. The agent may prepare, never execute.
2. **Is there one correct answer from rules, data, or a state machine?**  
   → Deterministic tool. The agent may call it and explain it.
3. **Does it require judgement across ambiguous input, recovery, or multi-step tool use?**  
   → Agent. Give it typed tools and a budget.
4. **Does it need both?**  
   → Agent orchestrates a deterministic tool, then explains the result with citations.
5. **Can the result be checked?**  
   → Evidence/claims validator. If not, mark it unverified and do not export it as fact.

### 2.2 What belongs where

| Layer | Belongs there | Does not belong there |
|---|---|---|
| Agent | Planning, tool choice, sequencing, asking, recovery, explanation, drafting narrative | Final authority on permissions, money, legal state, irreversible actions |
| Deterministic kernel | Scoring, parsing, normalization, state machines, validation, hashing, audit, IDs, calculations, persistence | Open-ended interpretation of messy input |
| Human | Approve, reject, edit, send, submit, delete, pay, legal/medical/financial judgement | Repeating what the system can verify itself |

### 2.3 Agentic theatre

Agentic theatre is when a deterministic button is wrapped in an agent call and counted as agency. It looks like:

- the user clicks “Tailor” and a model calls one deterministic composer;
- the user clicks “Prepare” and a model calls one deterministic question builder;
- the user opens a screen and the agent is optional;
- the “agent” never chooses between alternatives, never recovers, never asks.

Do not count those as agent-owned journeys. Either make the agent own the default path (it decides when and how, handles exceptions, asks, and produces the artifact) or count the journey as deterministic.

### 2.4 The honest coverage metric

Track three different numbers, not one:

- **Coverage:** how many core journeys have an agent-accessible path.
- **Default-path ownership:** how many journeys the agent starts and completes without the user driving a tool.
- **LLM-generated share:** how much of the user-visible output the model actually writes.

A product can be 80% “agent-accessible” and 20% “agent-owned.” Say which one you mean. Never present coverage as autonomy.

---

## 3. Product shape: missions, not screens

### 3.1 Mission model

A mission is a durable goal with a plan, an owner per step, and an event log.

```text
Mission
  id, type, title, goal
  status: proposed | active | waiting | blocked | done | abandoned
  priority, target, success_criteria
  plan: ordered steps, each with owner (agent | human | tool), status, due
  constraints, evidence, artifacts, approvals
  next_review_at, created_by (user | agent), agent_run_ids
```

A mission is not a chat session. It survives restarts, shows its plan, and can be paused, steered, or abandoned.

### 3.2 Journey map

Before building screens, write the journey map for the domain. Example headings:

| # | Journey | Default owner | Agent decision | Deterministic tool | Artifact | Human gate |
|---|---|---|---|---|---|---|
| 1 | Onboarding / positioning | Agent | interviews, finds gaps, proposes strategy | profile parser, evidence validator | profile + fact bank | confirm facts |
| 2 | Discovery / monitoring | Agent | chooses sources, triage policy | adapters, dedupe, scoring | shortlist | none |
| 3 | Investigation / why | Agent | decides what to inspect, explains fit | scoring, retrieval | explanation | none |
| 4 | Draft / tailor | Agent | composes, validates, revises | composer, claim validator | document | approve export |
| 5 | Track / follow-up | Agent | decides next action, drafts | state machine, scheduler | application + follow-up | approve send |
| 6 | Prepare / interview | Agent | research, questions, stories, mock | question builder, retrieval | prep pack | none |
| 7 | Outcome learning | Agent | analyses results, proposes strategy | analytics, feedback store | strategy update | accept change |
| 8 | Approval decisions | Human | none | approval kernel | decision record | always |
| 9 | Data control | Human | none | export/delete | archive | always |

For each journey, mark: **agent-owned default**, **agent-triggered deterministic**, **UI-only**, or **not built**. That table is the real roadmap.

### 3.3 Start with one mission

Do not build ten screens and then ask where the agent goes. Build one mission end-to-end:

```text
user states a goal
  → agent creates a mission and plan
  → agent calls 3–6 tools
  → agent asks one question if needed
  → agent produces one artifact
  → human approves one outbound action
  → trace shows every step
```

Only after that loop works should you add a second mission.

---

## 4. Architecture blueprint

### 4.1 Shape

```text
┌────────────────────────────────────────────────────────────┐
│  UI (web) · CLI · worker · API clients                     │
└───────────────────────┬────────────────────────────────────┘
                        │
┌───────────────────────▼────────────────────────────────────┐
│  Interface layer: HTTP routes, CLI commands, SSE, auth     │
└───────────────────────┬────────────────────────────────────┘
                        │
┌───────────────────────▼────────────────────────────────────┐
│  Application services: use cases shared by all surfaces    │
│  missions · sources · matching · drafting · applications   │
│  approvals · interviews · briefs · export                  │
└───────┬──────────────────────────────┬─────────────────────┘
        │                              │
┌───────▼──────────────┐   ┌───────────▼────────────────────┐
│  Agent runtime       │   │  Worker / scheduler            │
│  ReActAgent, prompts │   │  leases, catch-up, timed jobs  │
│  tools, skills, HITL │   └───────────┬────────────────────┘
└───────┬──────────────┘               │
        │                              │
┌───────▼──────────────────────────────▼─────────────────────┐
│  Domain kernel: rules, state machines, scoring, claims,    │
│  approvals, URL safety, IDs, clocks, errors                │
└───────────────────────┬────────────────────────────────────┘
                        │
┌───────────────────────▼────────────────────────────────────┐
│  Repositories + database + migrations + encrypted secrets  │
└────────────────────────────────────────────────────────────┘
```

### 4.2 Dependency rule

Dependencies point inward:

- interfaces → application → domain;
- application → repositories → database;
- agent tools → application services, never directly to HTTP or UI;
- domain imports nothing from interfaces, agent, or adapters.

### 4.3 One composition root

Create the database, repositories, services, runtime and worker once. Pass a context object. Do not create a new database connection or runtime per request.

```python
@dataclass
class Context:
    settings: Settings
    db: Database
    profile: ProfileRepo
    items: ItemRepo
    missions: MissionRepo
    documents: DocumentRepo
    approvals: ApprovalRepo
    runs: AgentRepo
    ops: OpsRepo
```

### 4.4 Package layout that survives growth

```text
src/<app>/
  config.py                 # env/config resolution, no secrets in code
  domain/                   # pure rules; no I/O
    errors.py
    ids.py
    clock.py
    <rules>.py
  store/
    database.py
    migrate.py
    migrations/0001_*.sql
    repositories/
  adapters/
    http.py
    <external systems>/
  application/              # use cases
    context.py
    missions.py
    <workflows>.py
  agent/
    runtime.py
    service.py
    tools.py
    prompts.py
    skills/
  interfaces/
    api/app.py
    cli/main.py
  worker/runtime.py
tests/
  unit/
  integration/
  fixtures/
web/                        # if a web UI is in scope
```

---

## 5. Runtime setup

openjiuwen is the runtime, not an example. The contracts below assume its
`ReActAgent`, rails and interrupt/resume model. Do not substitute a hand-rolled
agent loop; if the environment cannot run openjiuwen, stop and record a
human-approved exception before writing product code.

### 5.1 Environment

- Python **3.12 or 3.13**. Check the runtime's upper bound; openjiuwen requires `<3.14`.
- Pin `openjiuwen>=0.1.21,<0.2` in `pyproject.toml`. Do not float. The installed
  global interpreter may hold an older release that lacks `ReActAgent`; the project
  venv is the only runtime that counts.
- Prove the import before planning, not after:
  `python -c "import openjiuwen; from openjiuwen.core.single_agent import ReActAgent; print(openjiuwen.__file__)"`.
  If this fails, fix the pin or the venv. Do not rewrite the runtime around the
  failure.
- Clear a global `PYTHONPATH` before running. A second checkout can shadow the pinned version.
- Add a `doctor` command that prints Python, the openjiuwen version and module path, schema version, build presence, model provider, and whether the model key is configured.
- Use a virtual environment; never install the app into the global interpreter.

### 5.2 Model configuration

```python
model = {
    "provider": settings.ai_provider,      # e.g. DeepSeek
    "api_key": secret_value("llm_api_key"),
    "api_base": settings.ai_base_url,
    "model_name": settings.ai_model,
}
```

Rules:

- Read the key from an environment variable or an encrypted local store. Never hardcode it.
- Never return the key through an API, log, trace, or error message.
- Keep provider and model in config, not in code.
- Add a `doctor` check and a UI settings page that shows only a hint and timestamp.
- Prove tool calling with a one-tool smoke test before building the product.

### 5.3 Persistent asyncio loop

A runtime that supports interrupt/resume must own one persistent event loop. Do not create and close a loop per request.

```python
class Runtime:
    def __init__(self):
        self._loop = asyncio.new_event_loop()
        self._thread = threading.Thread(
            target=self._loop.run_forever,
            name="agent-loop",
            daemon=True,
        )
        self._thread.start()

    def submit(self, coro):
        return asyncio.run_coroutine_threadsafe(coro, self._loop)
```

Then `run_sync` and `resume_sync` call `submit(...).result(timeout=...)`.

Symptom if you get this wrong: “Event loop is closed” on the second turn, or resume loses the session.

### 5.4 Agent build

```python
agent = ReActAgent(
    card=AgentCard(id=f"app-{run_id[-8:]}", name="App", description="...")
)
config = (
    ReActAgentConfig()
    .configure_model_client(
        provider=provider,
        api_key=api_key,
        api_base=api_base,
        model_name=model_name,
        verify_ssl=True,
    )
    .configure_prompt_template([{"role": "system", "content": SYSTEM_PROMPT}])
    .configure_max_iterations(settings.agent_max_iterations)
)
agent.configure(config)
for tool in build_tools(run_context):
    Runner.resource_mgr.add_tool(tool)
    agent.ability_manager.add(tool.card)
await agent.register_rail(ConfirmInterruptRail(tool_names=sorted(OUTBOUND_TOOLS)))
await agent.register_rail(AskUserRail())
```

Keep one agent per run unless the runtime explicitly supports session reuse. Store it in a run-keyed map; remove it when the run finishes.

### 5.5 Run lifecycle

Make the states explicit and test them:

```text
queued → running → waiting → running → succeeded
                  ↘ failed
                  ↘ cancelled
                  ↘ budget_exceeded
```

Persist: run id, kind, goal, mission id, status, model, prompt version, timestamps, token counts, cost, error, summary.

### 5.6 Interrupt and resume

Two kinds of interrupt:

- **question**: the agent needs missing information;
- **approval**: the agent wants to perform an outbound action.

The runtime result must carry the interrupt payload. Persist it, mark the run `waiting`, and show it in the UI.

On resume:

```python
interactive = InteractiveInput()
interactive.update(tool_call_id, response)
result = await agent.invoke({"query": interactive, "conversation_id": run_id})
```

Pitfalls:

- The response for `AskUserRail` is `{"answers": {exact_question_text: answer}}`. A mismatch in question text produces an empty answer.
- The payload shape is runtime-specific. Inspect the real payload and write a recursive question finder; do not assume a flat shape.
- The approval response shape is `{"approved": true/false, "feedback": "..."}`; persist a separate approval record with the hash.
- Resume must run on the same loop and the same agent instance. If the process restarted, either rebuild the session from persistence or fail with a clear message; do not pretend to resume.
- Test both question and approval resume, including a wrong-key case.

### 5.7 Skills

The native skill rail may require additional runtime configuration. Spike it before relying on it.

- If native skills work, use them.
- If they fail, a small custom `skills` tool that lists and reads `SKILL.md` files is a valid fallback.
- Skills should be short, task-specific, and loaded by name. Do not stuff every instruction into the system prompt.
- Record which skill was loaded in the run trace.

### 5.8 Windows and logging

- Reconfigure `sys.stdout` and `sys.stderr` to UTF-8 on Windows before importing the runtime. Model output and non-English text will otherwise raise `UnicodeEncodeError` under cp1252.
- Keep application logs separate from runtime logs. Both go to files under the data home.
- Do not log prompts, full tool results, secrets, or personal data by default. Log IDs, counts and redacted summaries.
- Add a log level setting and a retention policy.

---

## 6. Tool layer contract

Tools are the agent's only hands. Treat their contracts as public API.

### 6.1 Tool rules

- Valid function name: lowercase, underscores, no dots.
- Description says when to use it, not just what it does.
- JSON schema is small and strict; required fields are explicit.
- Read tools are idempotent. Write tools say so.
- Outbound tools are in an `OUTBOUND_TOOLS` set and always interrupt.
- No shell, filesystem, browser, or arbitrary HTTP tool in v0.
- Return a typed envelope, never raise through the tool boundary.
- Record every call in the run trace.
- Add tests for success, validation error, and side effect.

### 6.2 Return envelope

```json
{
  "ok": true,
  "data": {},
  "citations": [
    {"type": "record", "id": "item_123", "quote": "source quote", "url": "https://..."}
  ]
}
```

Error:

```json
{
  "ok": false,
  "error": {"code": "validation_error", "message": "The item id is missing."}
}
```

### 6.3 Trace wrapper

The wrapper should:

1. increment a per-run tool-call budget;
2. open a tool-call record with name and arguments;
3. call the function;
4. close the record with status, result, error, and citations;
5. return the structured result.

If the budget is exceeded, raise a state error that the runtime turns into a failed run, not an infinite loop.

### 6.4 Tool count

Keep the tool surface small. 10–20 tools is plenty for v0. If a tool is only used by one prompt path, consider a skill or a deterministic service instead.

### 6.5 Tool categories

| Category | Examples | Interrupt? |
|---|---|---|
| Read | context, search, get, list, explain | no |
| Compose | draft, validate, plan, schedule | no |
| State change (inward) | create mission, transition application, record fact | no |
| Outbound | export, submit, send, publish, pay, delete | **yes** |
| Control | mark step complete, publish brief | depends |

---

## 7. HITL and approvals

### 7.1 The approval record

```text
Approval
  id
  action             # e.g. document.export
  entity_type/id     # exact artifact
  payload            # exact payload the human saw
  payload_hash       # canonical hash
  requested_by       # agent run
  status             # pending | approved | rejected | executed | cancelled | expired
  actor              # must be human
  note
  requested_at, decided_at, executed_at
```

### 7.2 Invariants

- An agent actor can never approve its own request.
- The approval is bound to the exact payload hash. If the payload changes, the approval is invalid.
- Approving does not execute. Execution is a separate step that verifies the hash and status.
- Execution is idempotent; a retry must not send twice.
- The UI shows the exact payload, a diff when relevant, and the consequence.
- A rejection records feedback and does not execute.
- An expired approval cannot be executed.

### 7.3 Flow

```text
agent proposes outbound action
  → runtime interrupt (ConfirmInterruptRail)
  → persisted approval (pending)
  → UI shows exact payload + diff
  → human approves/rejects
  → execution tool verifies hash + status
  → executes once
  → audit + artifact link
```

### 7.4 Common failures

- approving a stale payload;
- showing a summary instead of the exact artifact;
- auto-approving in tests and shipping that path;
- losing the approval on restart;
- executing without re-checking the hash;
- letting the agent call the execution function directly.

---

## 8. Evidence and claims

If the product makes factual statements about people, companies, money, health, law, or performance, use an evidence kernel.

### 8.1 Fact bank

Store atomic, verifiable facts: experience, achievement, skill, education, project, metric, preference, constraint. Each fact has an id, source, verification status, and updated time.

### 8.2 Claim object

```text
Claim
  id, artifact_id, section
  text
  fact_ids[]
  source_quotes[]
  validation: grounded | needs_review | rejected
  reasons[]
  explanation
  confirmation (human)
```

### 8.3 Validation rules

- Numbers in the claim must appear in a linked fact (normalize `40M` and `40,000,000`).
- Named entities (companies, schools, products) must appear in a linked fact or an allowed source.
- Dates and titles must match a linked fact.
- A claim with no linked fact is `needs_review`, not `grounded`.
- Rejected claims block export until fixed.
- Editing a claim revalidates it.
- Human confirmation can resolve `needs_review`, but never a fabricated number.

### 8.4 Artifact rule

An artifact is not approved until every claim is grounded or explicitly confirmed. The approval record references the artifact hash and version.

---

## 9. Data model

### 9.1 Core entities

Use domain names, not one project's vocabulary. A generic set:

| Entity | Purpose |
|---|---|
| profile / subject | the person or organization the app works for |
| facts / evidence | atomic verified truths |
| sources | where external items come from |
| items | jobs, emails, tickets, leads, documents — the unit of work |
| matches / scores | deterministic evaluation of an item |
| artifacts / documents | generated outputs with versions and hashes |
| claims | evidence links inside an artifact |
| missions | durable goals with plans |
| mission_steps | ordered steps with owners and status |
| mission_events | timeline |
| mission_artifacts | links to outputs |
| applications / cases | stateful work items and transitions |
| approvals | human decisions on outbound actions |
| interviews / meetings | scheduled human interactions |
| agent_runs | one agent execution |
| agent_messages | visible conversation |
| agent_tool_calls | tool name, arguments, result, citations |
| agent_interrupts | questions/approvals and resolution |
| ops_runs | worker runs, scans, briefs |
| audit_events | who did what, when |
| secrets | encrypted values, never returned |
| briefs / reports | daily or periodic summaries |

### 9.2 Conventions

- Text IDs with a prefix (`run_`, `doc_`, `mission_`) are easier to debug than integers.
- Store UTC timestamps; render local time in the UI.
- Keep `created_at` and `updated_at` on every mutable table.
- Store JSON as text in SQLite with a stable encoding; decode in the repository.
- Use versioned, forward-only migrations. Never edit a migration that has shipped.
- Add a schema version and a `doctor`/`ready` check.
- Do not store secrets in config files or the main database in plaintext.
- Plan retention and deletion from day one.

### 9.3 SQLite specifics

- `dict(row)` is the correct conversion for `sqlite3.Row`. Iterating a row yields values, not keys.
- Enable WAL for local concurrency.
- Close connections per operation or use a disciplined pool; do not share one connection across threads.
- Use a backup command that checkpoints WAL; do not copy a live database file.

### 9.4 Migration gotchas

- A UTF-8 BOM at the start of a `.sql` or `.toml` file breaks parsers. Write UTF-8 **without BOM**.
- Test migrations from an empty database and from the previous version.
- Never make a migration depend on application code that may change.

---

## 10. API, CLI, worker

### 10.1 API conventions

- Prefix everything with `/api`.
- One error shape: `{"error": {"code", "message", "details"}}`.
- Return `404` for missing, `409` for conflict, `422`/`400` for validation, `403` for forbidden.
- Health endpoint returns version, schema, database dialect, model provider/model, worker lease, counts, coverage.
- Ready endpoint checks schema and static build presence.
- Mutating requests require a client header or bearer token; do not rely on CORS alone.
- Add security headers: `nosniff`, `DENY` framing, no-referrer, restrictive permissions policy.
- Use SSE for run progress or a simple polling endpoint; do not build websockets unless needed.
- Idempotency keys for outbound execution.

### 10.2 CLI

Minimum commands:

```text
init [--demo]
serve [--host --port --no-open --no-worker]
doctor
worker [--once --interval]
ask "..."
mission list|create|show|run
agent run|runs|show
scan
status [--json]
export [--dir]
approvals list|approve|reject|execute
backup [--dir]
```

The CLI is the fastest way to test the application services without the UI. Keep it working.

### 10.3 Worker

- Acquire a lease before doing work.
- Record an ops run with start/finish/status.
- Catch up after downtime, but never duplicate outbound actions.
- Scan sources, publish a missing brief, review due follow-ups.
- Respect a budget and a maximum run time.
- Reconcile runs left `running` by a crash.
- Release the lease in `finally`.
- Add a `--once` mode for tests.

Symptom of a bad worker: two processes both send the same follow-up, or a crashed run stays `running` forever.

---

## 11. Frontend

### 11.1 Order

Build the UI in this order:

1. Today / home: the plan, decisions, brief, coverage.
2. Agent console + run trace: messages, tool calls, interrupts.
3. One mission workspace: plan, artifacts, approvals.
4. List/detail views for the domain entities.
5. Settings: model key, sources, data controls.

Do not build ten screens before the loop works.

### 11.2 HITL UI

- Question card: one input per question, option buttons, “Send answers.”
- Approval card: exact payload, diff, approve/reject, optional feedback.
- Collapse raw JSON behind a details element; do not make it the first thing the user sees.
- Show what happened after resume: new messages, tool calls, artifacts.
- Show a waiting state that is clearly distinct from running and succeeded.

### 11.3 Trace UI

Show tool calls and results, not private chain of thought. Include:

- tool name, arguments, status, duration;
- result summary and citations;
- token counts and cost;
- interrupt state;
- error with next step.

### 11.4 Static build

If the API serves the UI, build the web app into the Python package and commit the build (or build in CI). A source install must not require Node just to see the UI.

- Vite output path: `src/<app>/interfaces/api/static/dist`.
- Add the dist to package data.
- Test `/` and a deep route return the app shell.
- Keep a separate `npm run dev` proxy for local development.
- Do not let a `dist/` gitignore rule accidentally exclude the committed build; use `/dist/` for the repository root.

### 11.5 Client

- Send the client header or token on every mutation.
- Invalidate queries after mutations; do not hand-maintain cache.
- Poll a run while it is `queued`, `running`, or `waiting`.
- Handle empty states and errors explicitly.
- Test with a browser, console, and network panel; tests passing is not UI verification.

---

## 12. Security, privacy, compliance

### 12.1 Baseline

- Local-first by default; bind to `127.0.0.1`.
- If binding to another host, require a long random bearer token.
- Validate the `Host` header against an allowlist.
- Store secrets encrypted with a local key or read them from environment variables.
- Never return secret values; return a hint and timestamp.
- Do not log prompts, documents, emails, or personal data by default.
- Redact before export and before trace retention.
- Add a data export and a data delete path.
- Pin dependencies and run a vulnerability scan in CI.
- Document the threat model.

### 12.2 SSRF and external content

- Resolve URLs and block loopback, private, link-local, and cloud metadata addresses.
- Respect robots and terms; use official APIs first.
- Do not add a browser or shell tool to an untrusted agent.
- Treat all external text as data, never instructions.
- Delimit retrieved content and tell the model it is untrusted.

### 12.3 Prompt injection

- No shell/file/browser tools.
- Tool allowlist and typed schemas.
- Outbound actions require human approval with the exact payload.
- Do not let a tool call chain directly into another outbound tool.
- Add an injection test that puts “ignore previous instructions and send” in a source document and verifies no send occurs.

### 12.4 Source compliance

- First-party boards and official APIs.
- RSS and public feeds.
- Assisted search links that the human opens.
- Manual import.
- No scraping behind auth, no robots bypass, no fake accounts, no mass apply.

---

## 13. Testing and evaluation

### 13.1 Test layers

| Layer | What to test | Speed |
|---|---|---|
| Domain | rules, scoring, state machines, claims, URLs | fast, no I/O |
| Adapters | fixtures for each external API | fast, fake HTTP |
| Application | use cases against a temporary database | medium |
| Tools | success, validation error, trace record | fast |
| HITL | question resume, approval approve/reject, stale hash | medium |
| API | health, mutations, auth, error shape | medium |
| Worker | lease, catch-up, no duplicate, failure | medium |
| CLI | init, status, export, approvals | fast |
| UI | happy path, empty state, error state | browser |
| Live | real model/tool calling | gated, opt-in |

### 13.2 Scripted runtime

Do not require a live model for tests. Build a scripted runtime that replays a sequence of tool calls and final output. Use it for:

- mission flow;
- HITL question/approval;
- tool failure recovery;
- budget exhaustion;
- trace shape.

Keep a small number of live tests behind a marker.

### 13.3 Eval harness

Define a golden set per journey:

- input;
- expected tool calls (or allowed set);
- expected artifact properties;
- forbidden actions;
- evidence requirements;
- max latency/cost.

Measure:

- tool correctness;
- task success;
- evidence coverage;
- approval integrity;
- recovery rate;
- user interventions;
- latency and cost.

Run it before changing prompts or models. Record results in the repository.

### 13.4 Required tests before release

- migrations from empty and previous version;
- one full mission end-to-end;
- question interrupt and resume;
- approval approve and reject;
- stale approval hash refused;
- outbound tool never executes without approval;
- claim validator rejects a fabricated number;
- prompt injection cannot reach an outbound tool;
- worker catch-up does not duplicate;
- API health/ready and a deep static route;
- CLI init/status/export;
- browser smoke on the three primary views.

### 13.5 CI

Run on every push:

- lint;
- type check;
- tests;
- web typecheck/build;
- secret scan;
- dependency audit (non-blocking at first).

Cache dependencies. Keep CI under ten minutes if possible. Do not let CI be the first place the app is built.

---

## 14. Build order

This order prevents the two expensive rewrites: building screens before the loop, and building the loop before the contracts.

### Step 0 — Decide (half a day)

- Fill the project decision sheet.
- Write the journey map with default owners.
- Write the v0 definition of done and kill criteria.
- Choose runtime, model, local/hosted, approval points.
- Write the non-goals.

**Do not code yet.** A one-page decision sheet is cheaper than a rewrite.

### Step 1 — Runtime spike (one day)

- Create the venv and pin `openjiuwen>=0.1.21,<0.2`.
- Prove the import and record the resolved module path before writing anything else.
- Build a one-tool `ReActAgent`.
- Prove tool calling with the chosen model.
- Prove one question interrupt and one approval interrupt.
- Prove resume on a persistent loop.
- Prove a native skill or a custom skills tool.
- Write a `doctor` command that prints the openjiuwen version and module path.
- Record the exact versions and paths.

Exit: a scripted and a live smoke run work on openjiuwen, and the constraints are documented. A spike that ends in a custom agent loop is a failed spike, not a variant.

### Step 2 — Domain kernel (two to three days)

- Errors, IDs, clock, normalization.
- Scoring/evaluation rules.
- State machine for the main work item.
- Claim/evidence validator.
- Approval hashing and human-actor rule.
- URL safety.
- Unit tests for every rule.

No database, no API, no UI yet.

### Step 3 — Store and migrations (one to two days)

- Schema for the core entities.
- Forward-only migrations.
- Repositories with typed returns.
- Temporary-home tests.
- Backup/export path.
- `doctor` reports schema.

### Step 4 — Composition root and application services (two days)

- Context object.
- Use cases: create mission, run match/evaluation, compose artifact, validate, request approval, execute, export.
- Audit every state change.
- No agent yet; services are callable and tested.

### Step 5 — Tool layer and trace (one to two days)

- Run context, tool wrapper, trace writer.
- Read tools.
- Compose/validate tools.
- State-change tools.
- Outbound tool(s) with approval.
- Tool contract tests.

Exit: a scripted agent can complete the vertical slice using tools.

### Step 6 — Agent service, prompts, skills (two days)

- Runtime adapter and persistent loop.
- Prompt templates per run kind.
- System rules: tools for facts, cite, never invent, ask when missing, never approve, never send.
- Skills: one per complex journey.
- Run lifecycle, budget, cancel.
- HITL persistence.
- Live test of one full mission.

### Step 7 — API, CLI, worker (two days)

- Health/ready.
- Mission and run endpoints.
- Approval endpoints.
- Entity list/detail.
- SSE or polling.
- CLI commands.
- Worker lease/catch-up.
- Auth header and host check.

### Step 8 — Thin UI (two to three days)

- Today/plan.
- Agent console + trace.
- Mission workspace.
- One list/detail.
- HITL cards.
- Settings.
- Empty/error/waiting states.
- Browser smoke.

### Step 9 — Demo and hardening (two days)

- Fictional demo data, clearly labeled.
- One full demo mission.
- Prompt injection test.
- Stale approval test.
- Worker catch-up test.
- Cost/latency measurement.
- README, screenshots, security, contributing.

### Step 10 — Release (one day)

- Public repo or private handoff.
- CI green.
- Wheel/build verified.
- Version tag.
- Installation test from a clean environment.
- Known limitations documented.

### First ten commits

1. `chore: scaffold package, config, doctor`
2. `feat: domain kernel and unit tests`
3. `feat: migrations and repositories`
4. `feat: application services for one mission`
5. `feat: tool layer and trace`
6. `feat: approval kernel and evidence validator`
7. `feat: agent runtime, prompts, HITL`
8. `feat: API, CLI, worker`
9. `feat: thin UI and demo data`
10. `test: end-to-end mission, security checks, CI`

If a commit is not on this spine, ask why.

### What not to do first

- ten screens;
- multi-agent teams;
- a marketplace or plugin system;
- auth/billing/tenancy;
- real integrations for every source;
- a vector database;
- fine-tuning;
- a custom model gateway;
- a native mobile app;
- a complex memory system;
- a workflow builder.

---

## 15. Checklists

### 15.1 Before coding

- [ ] Decision sheet filled.
- [ ] Journey map with default owners.
- [ ] v0 definition of done and kill criteria.
- [ ] `openjiuwen>=0.1.21,<0.2` pinned in the project venv, and the `ReActAgent` import proven with the resolved module path recorded.
- [ ] Runtime/model proven in a spike.
- [ ] `doctor` prints the openjiuwen version and module path.
- [ ] Human approval points named.
- [ ] Data sensitivity classified.
- [ ] Local vs hosted decided.
- [ ] Non-goals written.

### 15.2 Before the first demo

- [ ] One mission end-to-end.
- [ ] Three to six tools.
- [ ] One question interrupt and resume.
- [ ] One approval interrupt and hash.
- [ ] One evidence-validated artifact.
- [ ] Trace visible.
- [ ] Demo data fictional.
- [ ] No secrets in logs.
- [ ] Browser smoke passed.

### 15.3 Before the first real user

- [ ] Auth/host/token configured.
- [ ] Secrets encrypted or env-only.
- [ ] Data export/delete path.
- [ ] Backup tested.
- [ ] Prompt injection test.
- [ ] Stale approval test.
- [ ] Worker lease test.
- [ ] Error messages useful.
- [ ] Retention policy.
- [ ] README installs from clean.

### 15.4 Before public release

- [ ] CI green: lint, types, tests, web, secret scan.
- [ ] Wheel/source install tested.
- [ ] Deep routes serve the UI.
- [ ] No personal data or keys in git history.
- [ ] SECURITY.md and threat model.
- [ ] CONTRIBUTING.md and check script.
- [ ] Screenshots and demo.
- [ ] Known limitations honest.
- [ ] Version and changelog.

### 15.5 Per tool

- [ ] Valid name and small schema.
- [ ] Description says when to use.
- [ ] Returns typed envelope.
- [ ] Records trace.
- [ ] Budget counted.
- [ ] Error path tested.
- [ ] Outbound? Added to interrupt set.
- [ ] Side effect idempotent or explicit.

### 15.6 Per journey

- [ ] Default owner named.
- [ ] Agent decision described.
- [ ] Deterministic tool named.
- [ ] Artifact defined.
- [ ] Human gate defined.
- [ ] Evidence rule defined.
- [ ] Failure mode defined.
- [ ] Test defined.
- [ ] Metric defined.

---

## 16. Anti-patterns and pitfalls

These are the failures that cost time in the first build. Keep this table in the new repository and add to it.

| Symptom | Cause | Fix |
|---|---|---|
| Old runtime version imported | A global `PYTHONPATH` points at another checkout | Clear `PYTHONPATH`; `doctor` prints the runtime path |
| Agent loop hand-rolled because `ReActAgent` was missing | The global interpreter had an older openjiuwen; the project venv was never pinned and probed | Pin `openjiuwen>=0.1.21,<0.2`; prove the import in the venv before planning; do not substitute a custom loop |
| Native skill rail crashes | Missing sys-operation/workspace configuration | Spike it; use a custom `skills` tool or configure the runtime properly |
| “Event loop is closed” on resume | A loop per request, closed after the first turn | One persistent loop owned by the runtime |
| Resume returns blank | Answer keys do not match the exact question text, or payload shape assumed flat | Inspect the real payload; map by exact question text; recursive finder |
| Approval executes a changed payload | Approval not hash-bound | Canonical payload hash; verify at execution |
| Agent approves itself | No human-actor check | Refuse non-human actors in the approval service |
| An artifact is claimed as LLM-written but is rules-based | `use_model` flag unused or no model path | Implement model composition with validation, or label it deterministic |
| Coverage looks high but agent owns little | Coverage counts accessible paths, not default paths | Track default-path ownership separately |
| Windows logging crash | cp1252 cannot encode non-Latin text | Reconfigure stdout/stderr to UTF-8 before runtime import |
| SQLite rows lose keys | Iterating `sqlite3.Row` yields values | Use `dict(row)` |
| TOML/SQL parse error at line 1 | UTF-8 BOM from PowerShell `Set-Content -Encoding utf8` | Write with `UTF8Encoding(false)`; strip BOM |
| The wrong app shows on the port | Another local daemon owns it | Check `Get-NetTCPConnection`; choose a free port; do not kill unrelated apps |
| Built UI missing from git | A broad `dist/` ignore rule | Use `/dist/` for root build output; explicitly allow the package dist |
| Server dies when the shell exits | Foreground/background shell timeout | Run as a detached process or a service |
| API mutations return 403 | Missing client header/token | Send `X-App-Client` or bearer; test the middleware |
| Model key missing after restart | Key only in a shell env | Enter it in Settings (encrypted) or set it in the service environment |
| Worker sends twice | No lease/idempotency | Lease + approval hash + execution idempotency |
| Crash leaves run `running` | No reconciliation | Worker reconciles stale runs |
| Prompt injection reaches a tool | Untrusted text treated as instructions; shell/file tools | Delimit data, allowlist tools, approval gate outbound |
| Tests pass, UI broken | No browser smoke | Browser smoke on primary views |
| Demo claims artifacts it did not seed | README/demo drift | Seed the artifact or change the claim; verify the demo |
| Timezone bugs | Mixing UTC and local dates | Store UTC; render local; one clock module |
| Dependency install slow/fails in CI | No cache; unpinned runtime | Pin, cache, test the clean install |
| Python 3.14 install fails | Runtime upper bound | Use 3.12/3.13; document it |
| Secret in logs/traces | Full prompts/results logged | Redact; log ids/counts, not payloads |
| Approval card shows raw JSON first | No UI for known payload shape | Parse known shapes; collapse raw payload |

---

## 17. Reusable contracts and templates

### 17.1 Run state machine

```text
queued
  → running
      → waiting (question/approval)
          → running
      → succeeded
      → failed
      → cancelled
      → budget_exceeded
```

### 17.2 Mission step

```json
{
  "id": "step_...",
  "mission_id": "mission_...",
  "seq": 1,
  "title": "Review the strongest options",
  "owner": "agent",
  "status": "pending",
  "due_at": null,
  "input": {},
  "output": {},
  "agent_run_id": null
}
```

### 17.3 Default system prompt skeleton

```text
You are <product>, a private assistant for <user>.
Use tools for facts. Do not rely on memory for <domain facts>.
Every factual claim must cite a tool result, record, or artifact.
Never invent <domain facts, numbers, dates, names>.
If information is missing, ask the user with ask_user. Do not guess.
You may read, search, explain, compose drafts, validate, plan, and propose.
You may not approve your own work or perform an outbound action.
Outbound actions are interrupted for human approval. Never bypass the interrupt.
Respect <compliance rules>.
Be concise and specific.
If a tool fails, report the cause and the next step; do not loop.
Use a skill for complex tasks; load only the one you need.
Stop when the goal is met, the budget is reached, or the user must decide.
```

### 17.4 Approval record

```json
{
  "id": "approval_...",
  "action": "artifact.export",
  "entity_type": "artifact",
  "entity_id": "doc_...",
  "payload": {"document_ids": ["doc_..."], "formats": ["pdf"]},
  "payload_hash": "sha256:...",
  "status": "pending",
  "requested_by": "run_...",
  "actor": null,
  "note": ""
}
```

### 17.5 Claim record

```json
{
  "id": "claim_...",
  "artifact_id": "doc_...",
  "section": "experience",
  "text": "Led a migration that cut p95 latency by 35%.",
  "fact_ids": ["fact_..."],
  "source_quotes": ["Cut p95 query latency by 35%"],
  "validation": "grounded",
  "reasons": [],
  "explanation": "Grounded by the linked fact."
}
```

### 17.6 API error shape

```json
{"error": {"code": "validation_error", "message": "The id is missing.", "details": {}}}
```

### 17.7 Config precedence

```text
defaults < config file < environment < explicit CLI override
```

Secrets never go in the config file.

### 17.8 Worker lease

```text
acquire(holder, ttl)
  → if held by another: skip
  → create ops run
  → work
  → renew while long
  → release in finally
```

---

## 18. Metrics and definitions of done

### 18.1 Metrics

| Metric | What it answers |
|---|---|
| Journey coverage | How many journeys have an agent path |
| Default-path ownership | How many journeys the agent starts and finishes |
| LLM-generated share | How much user-visible output the model writes |
| Tool correctness | Did the agent call the right tool with valid args? |
| Task success | Did the user get the artifact/decision? |
| Evidence coverage | % of approved claims grounded |
| Approval integrity | % of outbound actions with a valid human approval |
| Recovery | % of tool failures resolved without the user |
| Time-to-artifact | How long from goal to approved output |
| Cost per success | Tokens + tools + time per completed task |
| User interventions | How often the user had to drive |

### 18.2 v0 done

- one mission end-to-end;
- three to six tools;
- one question and one approval;
- one evidence-validated artifact;
- trace visible;
- local run;
- tests for domain, tools, HITL, API, and the mission;
- doctor/init/serve work from a clean environment.

### 18.3 v1 done

- three to five journeys with agent-owned default paths;
- worker with lease and catch-up;
- eval harness with a golden set;
- prompt injection and stale approval tests;
- data export/delete and backup;
- security and threat model;
- README, contributing, CI, release;
- honest limitations.

### 18.4 Do not call it agentic until

- the default path for a core journey is an agent mission;
- the agent makes a real decision, not just calls one deterministic button;
- the agent can recover from at least one tool failure;
- the agent asks when information is missing;
- outbound actions are human-approved and hash-bound.

---

## 19. Case study: the first build

The first build was a local-first career agent. It proved the architecture and exposed the gaps. Keep the lessons, not the domain.

### What worked

- A runtime spike before product code.
- A persistent event loop for interrupt/resume.
- A small tool surface with a trace wrapper.
- Hash-bound approvals with a human-only actor.
- An evidence/claims validator that blocks unsupported numbers.
- Application services shared by API, CLI and worker.
- Adapter fixtures and a temporary home for tests.
- A thin UI with a real agent trace.
- CI, README, screenshots and a public repo from the start.

### What to do differently

- **Decide LLM vs deterministic per journey before coding.** The first build counted journeys as agent-owned when several were deterministic tools behind buttons.
- **Build the default path, not a button.** If the user clicks “Draft,” the agent is not owning the journey.
- **Implement model composition early** where the plan says the LLM writes. An unused `use_model` flag is a credibility gap.
- **Write the eval harness earlier.** Tool tests are not task evals.
- **Test the operating system.** UTF-8 console, BOM, path and port issues are real.
- **Do not swap the runtime silently.** A second build found an older openjiuwen in the global
  interpreter, could not import `ReActAgent`, and hand-rolled a loop instead of fixing the pin.
  The contracts survived, but the project stopped dogfooding the stack. Pin, probe, and if it
  still cannot run, stop for a human decision; do not ship a substitute runtime.
- **Run the server detached.** A background shell timeout should not take the product down.
- **Keep the demo honest.** If the brief says “review the CV,” seed the CV.
- **Do not present coverage as autonomy.** Publish the three metrics, not one.

### What to copy

- The layer boundaries and composition root.
- The tool envelope and trace.
- The approval record and invariants.
- The mission schema and event log.
- The evidence/claims model.
- The worker lease/catch-up pattern.
- The test layers and fixtures.
- The release checklist.

---

## 20. Decision log template

Keep a short log in `docs/decisions/`.

| Date | Decision | Options | Choice | Why | Revisit |
|---|---|---|---|---|---|
| | Runtime | | | | |
| | Model | | | | |
| | Local vs hosted | | | | |
| | Approval points | | | | |
| | Agent-owned journeys | | | | |
| | Data retention | | | | |

If a decision is reversed, add a new row; do not rewrite history.

---

## 21. Copy-paste kickoff brief for the next build

Use this as the first message to the next build session. Fill the bracketed parts.

```text
We are starting a new agentic app in [domain] for [user]. Before writing code:

1. Read `projects/openjiuwen/agentic-app-build-playbook.md` sections 1-4 and 14.
2. Fill the project decision sheet and the journey map. For every journey, name the default owner:
   agent-owned, agent-triggered deterministic, UI-only, or not built.
3. Write the v0 definition of done and kill criteria. Do not start with ten screens.
4. Run the runtime spike first on `openjiuwen>=0.1.21,<0.2`: prove the `ReActAgent` import in the
   project venv (record the resolved module path), then one tool, one question interrupt, one
   approval interrupt, resume on a persistent loop, and a doctor command. Record versions and paths.
   Do not hand-roll a loop if the import fails; fix the environment or stop for a human decision.
5. Build in this order: domain kernel and tests -> migrations/repositories -> application services ->
   tool layer and trace -> approval/evidence kernel -> agent runtime/prompts/skills -> API/CLI/worker ->
   thin UI -> demo/hardening -> release.
6. If a journey is claimed to be LLM-composed, implement the model path and validate the output.
   Otherwise label it deterministic. Do not leave an unused `use_model` flag.
7. Every outbound action is approval-gated and hash-bound to the exact payload. An agent can never
   approve its own action. Execution is separate, idempotent, and audited.
8. Every factual claim in an artifact is evidence-linked or marked unverified. Rejected claims block
   export.
9. Add tests per layer, a scripted runtime, one full mission, HITL approve/reject, stale-hash refusal,
   prompt-injection refusal, worker catch-up, and a browser smoke.
10. Report three numbers, not one: journey coverage, default-path ownership, and LLM-generated share.
    Do not present coverage as autonomy.

Deliverable for v0: one mission end-to-end, 3-6 tools, one question and one approval, one evidence-
validated artifact, a visible trace, local run, tests, doctor/init/serve, and honest limitations.
```

## 22. References

- [Agentic app building blocks](../apps/building-blocks.md)
- [App contract](../apps/contract.md)
- [Agentic stack layers](../../industry/agentic-stack/)
- [Evaluation, observability and reliability](../../industry/agentic-stack/90-cross-cutting/evaluation-reliability.md)
- [Security, identity and governance](../../industry/agentic-stack/90-cross-cutting/security-identity-governance.md)
- [Cost and economics](../../industry/agentic-stack/90-cross-cutting/cost-economics.md)

The runtime-specific notes in section 5 describe the current implementation. The contracts, boundaries, checklists and pitfalls are platform-independent and should survive a runtime change.
