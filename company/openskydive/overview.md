# openSkydive, explained simply

**One-page summary:** [`openskydive-onepages.svg`](openskydive-onepages.svg). **Deck:** [`openskydive-product-deck.pptx`](openskydive-product-deck.pptx).

*As of 16 December 2026. Sources: the public checkout at `main@32bd900` (16 December 2026), v0.1.0, its README, plan and design specs, the protocol fixtures, the bridge and Rust source, and its test suites. openSkydive is a ThinkFlowLab project, built on openJiuwen computer-use. This note is context, not our roadmap.*

## The short version

- **openSkydive is a small glass overlay for a desktop computer.** Press a hotkey, say or type a task, and a computer-use agent clicks and types through your real apps while a pill at the top of the screen shows each step.
- It is an **open-source alternative to OpenAI Skydive** (unaffiliated), for **macOS 14+, Windows x64 and Linux (X11)**.
- The agent is **openJiuwen computer-use**: it reads each app's accessibility tree and screenshots, then acts through its own native drivers. openSkydive wraps it; it does not replace it.
- **Three modes:** **Act** does the task, **Dry run** plans and clicks nothing, **Guide** circles where you should click. **Esc Esc** stops any task; touching the mouse or keyboard pauses it.
- **Asks before risky steps** — sending, deleting, paying, submitting, entering a password — and waits for **Allow** or **Skip**. It can also be set to ask before *every* click or keystroke.
- **Other agents can borrow the desktop over MCP:** Claude Code, Codex or Cursor can either drive the desktop step by step or hand a whole task to openSkydive, under the same overlay, confirmations and stop key.
- It is **v0.1.0, Apache-2.0, alpha**. The repository went public on **15 December 2026** and had 28 commits by 16 December. The installers are in place; the first release assets were still pending when this note was written.

## What it looks like

![The pill during a task: Choosing PDF, step 3, 0:03, with Pause and Stop](assets/openskydive-pill.png)

*The default **pill**: one steady line with the current step, step count and elapsed time. It never changes width or jumps.*

![The panel after a task: four ticked steps, the result and a Follow up box](assets/openskydive-panel.png)

*The **panel** shows the whole task: every step with a tick, the full answer, and a box to follow up. The screen edge glows blue while the agent works and amber when it needs you.*

The README also carries four **scripted demo GIFs** adapted from OSWorld 2.0 workflows (expense claim, purchase sheet, FreeCAD bracket, "ask when two sources disagree"); the README says they are scripted placeholders and that recordings of the real agent will replace them.

## What it is

openSkydive is a **shell around a computer-use agent**, not a new agent platform. The whole product is a thin three-process stack:

| Part | Language | What it does |
|---|---|---|
| **Overlay** | TypeScript, one Tauri window per display | Transparent, always on top, click-through except its own controls. Draws the bar, pill, screen ring, Guide ink and typography; renders the panel, settings and welcome window |
| **Core** | Rust, Tauri 2 | Global hotkeys, Esc Esc, tray / menu bar item, windows, focus and bar position, settings, history, OS keychain, starts and stops the bridge, hosts the local MCP socket, update check |
| **Bridge** | Python 3.11–3.13 | Wraps openJiuwen computer-use as `create_agent`; prints one JSON event per line and reads commands on stdin; enforces modes, confirmations and pause; hosts the MCP server |

The model is whatever you point it at — OpenRouter (default: `anthropic/claude-haiku-5.5`), Anthropic, OpenAI, Google, Ollama, LM Studio, or any OpenAI-compatible URL. The key lives in the OS keychain or the environment.

## How it works

```text
hotkey → overlay: voice or text task
       → Rust core: start bridge, hold settings, history, keys
       → Python bridge: mode gate → confirm risky step → pause if you are using the machine
       → openJiuwen computer-use: read accessibility tree + screenshots → click, type
       → events back: thinking → step → confirm / paused / done / failed → overlay
```

- **One protocol, three languages.** `protocol/fixtures.jsonl` holds one example of every event and command. TypeScript, Rust and Python each have a contract test that parses every line; the TypeScript core is a pure reducer (`event -> view state`), and dependencies point inward (`core` imports nothing from `ui`, `transport` or Tauri).
- **Commands** (overlay → bridge): `start`, `follow_up`, `stop`, `pause`, `resume`, `answer`, `set_mode`, `keys_ready`.
- **Events** (bridge → overlay): `heard`, `thinking`, `step`, `guide`, `confirm`, `paused`, `resumed`, `keys`, `undone`, `done`, `failed`, `stopped`.
- **Guardrail placement.** `real_agent.py` turns routing off so `computer_use` is the only tool that can act, then registers one **openJiuwen rail** (`before_tool_call`) that holds the call until the bridge says yes. A refused step is skipped and the model is told it was skipped on purpose.
- **The agent itself** is `openJiuwen-ai/computer-use`, whose harness is described in *Towards Hyper Agents for Long-Horizon Computer Use* (Yu et al., arXiv:2611.36988). openSkydive patches one behaviour: it disables the agent's own wait-for-idle because typing the task counts as input; its own `hands_off` logic pauses instead.

## Modes

| Mode | What happens |
|---|---|
| **Act** | The agent does the task. It tries to ask first before sending, deleting or paying |
| **Dry run** | The agent plans and shows each step; nothing is clicked or typed |
| **Guide** | The agent draws a ring, arrow and spotlight for each step; you do it yourself and it never clicks |

The same mode gate is enforced in the bridge (`gate.py`): any call that sends input is refused outside Act, and only looking is allowed everywhere. **Dry run** and **Guide** are therefore enforced by code, not by the prompt.

## Asking before risky steps

The confirmation gate is the most interesting design choice:

- `gate.py` scans the step's **title and code** for input calls and risky verbs (`send`, `delete`, `remove`, `erase`, `empty`, `pay`, `purchase`, `buy`, `submit`, `transfer`, `publish`, `post`, `password`, `passcode`).
- A risky step emits a `confirm` event; the overlay shows the step title turned into a question ("Send the reply?") and labels the button with its verb (**Send**, **Delete**, **Pay**…). The run waits on that answer id.
- The README is explicit about the limit: **this is best effort** because it reads the words the model chose for the step, not what is on screen. It catches most risky steps and misses some. The hard guarantee is the setting **Ask before every click or keystroke**, which sends every input step to you.
- Step **titles** are part of the contract: the MCP tool description tells the calling agent to start a risky step's title with the risky verb, because that is what the gate reads.

This is weaker than HOPA's fail-closed payment class, but it is honest about what it is and gives the user a strict mode.

## Hands off: pause when you touch the machine

- If you use the mouse or keyboard within **3 seconds** before the agent is about to act, the task pauses with "Paused: you used the mouse or keyboard" and waits for **Resume** (⌘P / Ctrl+P).
- Input from pressing start or Resume (2-second grace) and the agent's own clicks (0.5-second slack) do not count.
- **Esc Esc** stops a task at any time, wherever you are; stopping during Thinking returns to idle and ignores late events.
- If the bridge process dies mid-task, the placeholder becomes `failed`, not a stuck Working pill.

## Notes for one app

Short standing instructions for a single app — e.g. *Sign emails with 'Best, Sam'* for Mail.

- Only for the app the request names or the app that was in front when you opened the bar (macOS).
- Limits: 10 apps, 5 notes per app, 200 characters per note.
- The gate never reads notes; the prompt tells the agent that notes **never replace the request** and **never change how a step is confirmed**.
- *Never send notes* keeps them stored and sends none.

## Use it from other agents (MCP)

Off by default. Turned on in Settings → Privacy and safety. The MCP server is the app itself started with `--mcp`; it talks to the running app over a `127.0.0.1` socket that only a client holding the token in the app's `mcp.json` can use.

| Way | Tools | Who decides each click |
|---|---|---|
| **Drive** | `begin`, `observe`, `act`, `finish` | The calling agent, with its own model. No openSkydive key needed |
| **Hand off** | `run_task`, `set_mode` | openSkydive's own agent, with your key. The caller gets the result |

- `task_status` and `stop` work for both; one task runs at a time, whoever started it.
- A waiting `run_task` returns when the task is done, failed or stopped, or after 10 minutes with `still_running`.
- Every step a calling agent drives appears in the overlay like your own; risky steps wait for Allow or Skip; moving the mouse pauses it; Esc Esc stops it and the waiting `act` returns `stopped_by_user`.
- `--tools drive` or `--tools handoff` restricts the tool set.

## Models, keys and what leaves your computer

- **Where the key goes:** OS keychain (macOS Keychain, Windows credential store, Secret Service on Linux) or environment (`OPENROUTER_API_KEY`, `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, `GEMINI_API_KEY`). Keys are redacted in error text, History and the bridge log.
- **To the provider you pick:** your task, and the screenshots and accessibility text of the apps the agent works in. With Ollama or LM Studio, calls stay on the computer.
- **Local:** notes, task history (no screenshots), settings. The update check is one GET to GitHub's API at launch and once a day; it can be turned off.
- **Voice:** the system webview's speech recognition; it may send audio to Apple or Microsoft. Type instead to keep it local. On Linux voice only works where WebKitGTK has speech recognition.
- **Other limits:** some actions are refused even with approval (the underlying agent's rules), and a failed step reports the reason and what state was left behind.

## Appearance and shortcuts

| Style | What you see |
|---|---|
| **Top pill** (default) | Bar at top centre while a task runs; click the pill to open the panel |
| **Menu bar popover** | A panel under the menu bar or tray icon |
| **Mascot** | **Beebou**, Orbit's bee, in a corner; the bar appears only when it needs you |

- **Two global shortcuts only:** open the panel / back to the pill (⌥Space / Ctrl+Shift+Space), and Esc Esc to stop. Everything else works while the panel has the keyboard and is drawn as a key cap on its button: pause, microphone, Act/Dry run/Guide, Allow/Skip, run again, history, settings. Any shortcut can be rebound in Settings; clashes are refused before saving.
- The bar can be dragged, snaps to the screen's centre line within 12 px, resets on double-click, and remembers its spot across restarts.

## What works, what does not

**Working in this checkout**

- Overlay, pill/panel/menu bar popover/mascot, welcome window and Settings.
- Act, Dry run and Guide modes; confirmation gate plus "ask before every step"; pause on user input; Esc Esc.
- Voice-in and typing; any OpenAI-compatible provider; keychain keys and redaction.
- MCP server in drive and handoff modes with the same gate, pause and stop rules.
- Local history; per-app notes; shortcuts rebinding; update check.
- Builders for macOS DMG, Windows setup `.exe` and Linux `.deb`, plus nightly CI builds and tag-triggered releases.

**Known limits and gaps**

- **Alpha, two days old.** The first release assets were still pending at the time of this note; Windows installers are unsigned and SmartScreen warns.
- **Risk detection is word-based and best effort.** See above; strict mode is the fallback.
- **Linux** needs an X11 session. On Wayland the agent can read apps but cannot screenshot, click or type. On Linux the overlay can appear in the agent's own screenshots, and the menu bar popover opens at the top of the screen because Tauri reports no tray click.
- **Windows** has no automated UI test of the whole app; the agent's driver needs .NET Framework 4.8 and the C# compiler.
- **macOS permissions** belong to the helper (`Jiuwen CUA`, bundle `com.openjiuwen.cua`); an ad-hoc signed helper can show a permission as ON while granting nothing, so the welcome window offers a reset of a stale grant.
- **No real-agent recordings yet:** the README demo GIFs are scripted scenes from OSWorld 2.0 examples.
- **One task at a time.** A second task, local or MCP, is refused while one runs.
- **Not a continuous audio/video device:** duplex voice, vLLM-Omni models and local inference are listed as coming soon; the streaming engine is out of this repo and is meant to drive the same overlay over the same protocol later.

## How it relates to our products

| Product | Relationship |
|---|---|
| **openJiuwen / agent-core** | **Built on it.** The agent and its native drivers are `openJiuwen-ai/computer-use`; openSkydive adds the overlay, modes, confirmation rail (an openJiuwen `AgentRail`), pause logic, MCP bridge and packaging. It does not use JiuwenSwarm's server. |
| **DigitalMate** | Both are personal assistants with actions, but surfaces differ: DigitalMate is a HarmonyOS phone app with cloud tasks; openSkydive is a desktop overlay operating local apps with a GUI agent. |
| **HOPA** | Closest sibling idea: both put an agent behind a user-facing gate that asks before dangerous actions. HOPA's payment gate is fail-closed and phone-bound (HarmonyOS prototype, now moving to Android); openSkydive's gate is word-based, best-effort on a desktop, with an optional ask-every-step guarantee. |
| **Orbit** | Same owner (ThinkFlowLab). openSkydive reuses Orbit's Beebou mascot as one of its three appearances; Orbit is a shared desktop workspace for people and agents, openSkydive is a desktop overlay that drives your apps. |
| **MobileGym** | Complementary. MobileGym simulates and benchmarks mobile GUI agents; openSkydive is a real desktop GUI agent; its demo scenes are adapted from OSWorld 2.0, not MobileGym. |
| **Nullius** | Evaluation layer could score it; no integration. |
| **Belle / FlyBot** | Different surface: team chat and team workspace, not a single-user desktop overlay. |
| **AgentDescent** | No integration. openSkydive's prompts/skills could be targets for offline evolution. |
| **OpenDirector / PPMA** | Same owner, different layers (local media creation; memory-first project manager). No direct relation. |

## Why it matters

- **The overlay is a strong form factor.** One global hotkey, speak a task, a pill shows each step, Esc Esc stops it — the agent works inside the apps already on screen instead of in a new workspace. It fits the same "come to the user, stay on the surface" logic that Duet and Instinct argue for.
- **The gate is in the bridge, not the prompt.** A rail holds the tool call before it executes; the model cannot talk its way around it. The honest `best effort` wording and the strict "ask before every step" switch are worth copying in our own products.
- **Three modes are a trust ladder.** Dry run and Guide let a cautious user watch the agent plan or be shown where to click before letting it act. Both are enforced by refusal in the bridge.
- **MCP turns the overlay into shared desktop infrastructure.** Other agents can borrow the phone-like desktop with the human's overlay, confirmations and stop key intact — drive or handoff, same rules.
- **A small, fast, contract-first build.** One `fixtures.jsonl` is parsed by TypeScript, Rust and Python tests; the public repo went from initial commit to installers and 28 commits in two days. It is a useful template for a thin app on top of the openJiuwen agent stack.
- **Reuse works:** the agent is upstream openJiuwen computer-use, the mascot is Orbit's, the shell is Tauri.

## Open questions

- **Will word-based risk detection be enough?** It reads titles and code, not the screen. Today the answer is "best effort plus a strict mode"; a stronger version could classify actions or inspect the screen before acting.
- **When will the first installers and real demos ship?** The builders and nightly CI exist, the release assets and real-agent recordings were still pending.
- **Can a second app or agent share the desktop safely?** Only one task runs at a time and Esc Esc stops the current one; there is no queue or per-agent attribution beyond the task id.
- **Will the streaming engine land on the same overlay?** Duplex voice, vLLM-Omni and local inference are planned; the protocol was designed to accept an engine that streams audio and video.
- **What happens to notes and Guide under prompt injection?** Notes never change confirmation, but they are text the model follows; Guide's ring comes from the model's reported point.
- **Will it connect to Orbit or Nullius?** Natural neighbours (shared rooms, evaluation), no wired integration.

## Sources

- Repository: <https://github.com/ThinkFlowLab/openSkydive> — local checkout `C:\Workspace\openjiuwen-thinkflowlab\openSkydive` at `main@32bd900`, v0.1.0, Apache-2.0
- README: `README.md`
- Design and build plan: `docs/plan.md`
- Specs: `docs/superpowers/specs/2026-12-15-readme-demo-grid-design.md`, `2026-12-15-shortcuts-design.md`, `2026-12-16-overlay-polish-design.md`; implementation plan: `docs/superpowers/plans/2026-12-15-openskydive.md`
- Protocol contract: `protocol/fixtures.jsonl`
- Bridge: `bridge/openskydive_bridge/gate.py`, `confirmation.py`, `authorizer.py`, `hands_off.py`, `app_notes.py`, `real_agent.py`, `mcp_server.py`, `app_link.py`, `remote_control.py`
- Rust core: `src-tauri/src/app.rs`, `permissions.rs`, `notes.rs`, `remote.rs`, `update.rs`
- Agent upstream: <https://github.com/openJiuwen-ai/computer-use>; paper arXiv:2611.36988
- Images: `assets/appearance/pill.png`, `assets/appearance/panel.png`, `assets/demo/*.gif` (scripted placeholders adapted from OSWorld 2.0)
