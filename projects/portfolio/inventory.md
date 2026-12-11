# Portfolio inventory — 2026

openJiuwen is not a single product: it is a family of products and SDKs. This year I worked on three
of them — **Agent Core** (the agent runtime and SDK), **Agent Studio** (visual development) and
**JiuwenSwarm** (the agent product) — and then built products on top.

Six chapters. Each entry is one poster on the site: a name, one plain sentence, and where it lives.
Order within a chapter is the order it should appear on the page.

The `Where` column lists every repository with real work behind the item, not just its primary home.
A chapter groups items by where they mostly live; the column keeps the rest honest.

Where also includes the Gitcode forks `michaelhuawei/agent-core` and `michaelhuawei/agent-studio`, whose branches were never mirrored to GitHub: `browser-component`, `ftp_component`, `rest_api_curl`, `feature/self-healing-engine`, `feature/self-evolution_hermess_style`, `trajectories_analyzer`. Work on those branches counts.

A capability that exists in more than one product appears in every chapter that ships it, with the same poster and the same Where column. Agent Core is the foundation, so several items appear in both the core chapter and the product chapters that expose them. Research items stay in the research chapter even when they touch a product.

## 01 · Agent Core

The runtime and SDK that everything else is built on.

| Item | What it is | Where | Status |
|---|---|---|---|
| Failure analysis | Read recorded sessions to find why agent tasks fail. | Agent Core | delivered |
| Failure fixes | Fixed the recurring failures: startup crashes, loops, wrong output paths, losing the task after compression. | Agent Core, JiuwenSwarm | in review |
| Multi-rollout and Best-of-N | Runs a task several times with different strategies and keeps the best result. | Agent Core | merged |
| Team verification | A reviewer agent scores each teammate's output before the lead combines it. | Agent Core, JiuwenSwarm | in review |
| Skill recommendation | Recommends the skills relevant to the current task. | Agent Core | shipped |
| Trajectory capture | Records agent turns and tool calls, stores them as samples and sends them to a judge for scoring, feeding online learning. | Agent Core | merged |
| MCP Integration | Connects to MCP servers and discovers their tools automatically. | Agent Core, Agent Studio | shipped |
| REST API | All HTTP methods with strict validation, compatible with n8n. | Agent Core, Agent Studio | shipped |
| Browser Automation | Controls a real browser: navigate, click, fill, extract, screenshot. | Agent Core, Agent Studio | shipped |
| File Transfer (FTP/FTPS/SFTP) | Uploads and downloads files with authentication, retries and pooling. | Agent Core, Agent Studio | shipped |

## 02 · Agent Studio

The visual platform where agents and workflows are built.

| Item | What it is | Where | Status |
|---|---|---|---|
| Workflow Import & Export | Imports n8n workflows; exports workflows as standalone Python code. | Agent Studio | shipped |
| Plugin Marketplace | A plugin marketplace with categories, schema validation and a CLI to create new plugins. | Agent Studio | shipped |
| Scheduled Triggers | Runs agents and workflows on cron schedules, webhooks or content changes. | Agent Studio | shipped |
| Browser Automation | Controls a real browser: navigate, click, fill, extract, screenshot. | Agent Core, Agent Studio | shipped |
| File Transfer (FTP/FTPS/SFTP) | Uploads and downloads files with authentication, retries and pooling. | Agent Core, Agent Studio | shipped |
| MCP Integration | Connects to MCP servers and discovers their tools automatically. | Agent Core, Agent Studio | shipped |
| REST API | All HTTP methods with strict validation, compatible with n8n. | Agent Core, Agent Studio | shipped |
| Connect | Runs the platform from Telegram, Slack, Discord, WhatsApp, Teams, Email, SMS, CLI and MCP. | Agent Studio | shipped |
| Studio fixes | Fixes for MCP arguments, plugin cleanup, trigger runs and Docker installs. | Agent Studio | shipped |
| Evaluation System | Test suites and graders, with a pass-rate gate before release. | Agent Studio, JiuwenSwarm | shipped |

## 03 · JiuwenSwarm

The agent product, and the tools that let people trust it.

| Item | What it is | Where | Status |
|---|---|---|---|
| Failure fixes | Fixed the recurring failures: startup crashes, loops, wrong output paths, losing the task after compression. | Agent Core, JiuwenSwarm | in review |
| Team verification | A reviewer agent scores each teammate's output before the lead combines it. | Agent Core, JiuwenSwarm | in review |
| TraceHound | A viewer that replays any past session turn by turn, with cost and tool calls. | JiuwenSwarm | shipped |
| Evaluation System | Test suites and graders, with a pass-rate gate before release. | Agent Studio, JiuwenSwarm | shipped |
| Usability Review | A review with nine user personas that produced 28 ranked issues. | Agent Studio, JiuwenSwarm | delivered |
| Live agent activity | Shows model calls and worker activity while the agent is running. | JiuwenSwarm | shipped |

## 04 · Surfaces

The other places the ecosystem ships.

| Item | What it is | Where | Status |
|---|---|---|---|
| IDE plugins | JetBrains and VS Code plugins, released in 0.2.8. | channels | shipped |
| Browser extension | Lets the agent read and work with any web page you open. | channels | shipped |
| JupyterLab integration | Runs agents and multi-agent swarms inside Jupyter notebooks. | channels | built |
| SDKs | Python, TypeScript and HTTP clients for the same runtime. | channels | built |
| BeeChat | A chat bot with a bee mascot for question-and-answer conversations. | channels | built |
| VibeStudio | Build a web app by describing it; agents write the code with a live preview. | channels | built |

## 05 · Products

Products built on the platform.

| Item | What it is | Where | Status |
|---|---|---|---|
| HOPA | A personal assistant that operates real apps on HarmonyOS, Android and Windows. | Creative Apps | prototype |
| CoachMe | Turns a sports video into form and footwork feedback with drills. | Creative Apps | approved |
| LAIX | A decision layer that decides whether an agent should wait, act, ask or escalate. | Creative Apps | v0.18.0 |
| DigitalMate Web | A web and Android port of another team's HarmonyOS app, used for testing. | Creative Apps | live |
| openJiuwen Works | A software factory: a bug report goes in, a reproduced and proven fix comes out. | Creative Apps | in progress |
| TripWise | A multi-agent travel planner that builds a full itinerary. | Agent Studio | shipped |
| StudyRoom | A small-group learning room that decides when to wait, hint or call the teacher. | demo | built |
| Demo applications | Seven small apps: geospatial change, event planning, root-cause analysis, meeting recall, bug reproduction, study guides, daily workouts. | demos | live |
| Engram | A private knowledge base that searches your own markdown notes. | personal | prototype |
| Pattern | An interview coach that makes you prove you understand a pattern. | personal | prototype |
| Scout | A private job-search assistant: roles, fit, applications and interview prep. | personal | prototype |
| OpenCode Mobile | An Android client for a self-hosted coding agent. | personal | prototype |

## 06 · Research

Research and experiments.

| Item | What it is | Where | Status |
|---|---|---|---|
| Self-evolving skills (SAGE / Hermes) | Learns from its own runs and updates its skills; part of it shipped as skill recommendation. | Agent Core, sage | research |
| Self-healing | Detects failing runs and decides how to recover. | Agent Core, JiuwenSwarm | built |
| Thalamus | Selects which skills, memory sections and tools enter the context window. | cortex | built |
| SkillForge | Optimises a skill definition offline against a test set. | cortex | built |
| SkillTend | Keeps skills and memory up to date while the agent runs. | cortex | built |
| Plugin architecture | A design for making Agent Core and JiuwenSwarm fully pluggable; design only. | Agent Core, JiuwenSwarm | design |
| Knowledge base | 207 questions on AI engineering, each with how Jiuwen implements it; site, EPUB, Anki and Android app. | personal | published |
| Agentic briefings | A monthly summary of the agentic AI industry, written for the team. | internal | series |

## 07 · In the field

Where the work meets the industry.

| Item | What it is | Where | Status |
|---|---|---|---|
| Future of AI 2026 | Represented openJiuwen at the Tel Aviv conference: full-day booth, live demos and technical Q&A; the project gained about 1,900 GitHub stars in two weeks and national press coverage. | Tel Aviv | 2026 |
| AAIF working groups | Contributed to the Agentic AI Foundation's working groups on interoperability, evaluation standards and agent architecture. | AAIF | participant |

## Open questions
- Trajectory capture is a core capability, distinct from TraceHound: the first records and scores runs for learning, the second replays them for people.

- OpenCode Mobile is included as a prototype; drop it if you would rather not show it publicly.
- Statuses marked *in review* and *prototype* must not read as shipped on the site.
- The knowledge base and the briefings are personal/team work, not company products; keep the wording neutral.
- Agent Core is the ground; Agent Studio and JiuwenSwarm are products on it. Do not describe them as siblings.
