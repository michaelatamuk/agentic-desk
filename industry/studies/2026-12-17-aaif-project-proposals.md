# AAIF project proposals — what people are building

*Snapshot: 17 December 2026. Source: [aaif/project-proposals](https://github.com/aaif/project-proposals/issues) — all 72 non-PR project proposals (#1–#82). This is a reading guide to the ideas, not an endorsement of any project.*

Each entry is grouped by the problem it solves and written to be understood on its own, without opening the original issue. The issue number links to the full application and discussion. A short status is included at the end of each entry for context, but the main point of this document is **what each project is about**.

**Quick glossary:** **MCP** (Model Context Protocol) is a common way for AI assistants to call external tools and data. An **MCP server** is a service that exposes tools or data through MCP. **A2A** (Agent2Agent) is a protocol for AI agents to talk to each other. **Policy-as-code** means rules for what an agent may do are written as machine-readable code and checked automatically. **REST / gRPC / SOAP (WSDL)** are common ways software systems call each other. **OAuth** is a standard way to grant an app limited access to an account. **RAG** (retrieval-augmented generation) means an AI model looks up external information before answering. **SQLite** is a small database stored in a single file. **Kubernetes** is a system for running containerized software across servers. **Ed25519** is a modern digital-signature algorithm. **Zero-knowledge proof** is a cryptographic way to prove something is true without revealing the underlying data. **Hash chain / Merkle tree** is a tamper-evident record where each entry is linked to fingerprints of earlier entries. **SSRF** (server-side request forgery) is an attack that tricks a server into calling internal systems.

## Categories at a glance

| Category | Projects | What it covers |
|---|---:|---|
| [Protocols & interoperability](#protocols) | 16 | Formats and protocols that let agents talk to tools, models, editors, other agents, or each other. |
| [Gateways, registries & discovery](#gateways) | 7 | Proxies, gateways, directories and registries that route traffic, find agent resources, or manage a catalog of them. |
| [Security, policy & guardrails](#security) | 16 | Tools that check, limit, filter or block what an agent is allowed to do or see. |
| [Identity, receipts & audit](#trust) | 11 | Ways to know who an agent is, what it did, under whose authority, and how to verify that later. |
| [Memory & context](#memory) | 6 | Ways for agents to remember conversations, facts, skills or user preferences across sessions. |
| [Runtime, orchestration & sandboxes](#runtime) | 10 | Platforms that run agents safely, coordinate multiple agents, recover jobs, or supply compute. |
| [Apps, UX & other ideas](#apps) | 6 | End-user experiences, visual agent interfaces, community projects and early ideas. |

### What people are building — the short version

- **Making agents talk to things:** protocols for editors ↔ coding agents, agent ↔ agent communication, tool descriptions, skills and plugin packaging.
- **Watching and controlling agents:** policy checkpoints, firewalls, privacy filters, sandboxes, approval gates and spend/audit controls.
- **Proving what happened:** agent identity, signed receipts, tamper-evident audit logs and outside-verifiable records of actions.
- **Remembering:** memory layers for conversations, facts, coding conventions and user preferences.
- **Finding and routing:** gateways, registries and proxies for MCP servers, agents and reusable resources.
- **Running agents:** execution environments, workflow engines, control planes, job recovery and distributed inference.
- **Very few consumer apps:** almost everything submitted is infrastructure or a developer tool; end-user apps and community content were rare and mostly declined.

---

## <a id="protocols"></a>Protocols & interoperability

Formats and protocols that let agents talk to tools, models, editors, other agents, or each other.

### sources-lib · [#74](https://github.com/aaif/project-proposals/issues/74)

A Rust library that gives one adapter interface for many data sources — files, shell, HTTP, Git/GitHub, databases, directories, metrics, MCP servers and A2A agents — with a JSON-RPC MCP sidecar and an HTTP control server.

*Status at snapshot: Declined.*

### Open Tool Specification (OTS) · [#63](https://github.com/aaif/project-proposals/issues/63)

A contract-first, language-agnostic specification for describing MCP tools, resources and prompts — like OpenAPI does for REST APIs — so people and machines can read what a tool does and what inputs it needs.

*Status at snapshot: Declined.*

### Agent Plugins · [#56](https://github.com/aaif/project-proposals/issues/56)

An open, vendor-neutral standard for packaging reusable agent extensions into installable plugins. A plugin can bundle reusable skill folders (instructions and scripts) and MCP server configurations, and works across compatible AI clients.

*Status at snapshot: TC approved · Growth (GB vote / paperwork).*

### agentproto-privacy-preserving-dialog-recovery · [#55](https://github.com/aaif/project-proposals/issues/55)

A research prototype for keeping multi-agent conversations recoverable when a gateway fails, while preserving each domain's identifiers and enforcing authorization rules across administrative boundaries.

*Status at snapshot: Declined · too early.*

### legacy2mcp · [#54](https://github.com/aaif/project-proposals/issues/54)

A tool that turns legacy enterprise systems — SOAP/WSDL services, relational databases and older REST APIs — into typed MCP tools that AI agents can call safely. Tools are generated from the live schema, every call is validated, and the model never writes SQL itself.

*Status at snapshot: Declined · too early.*

### Weft Coordination Protocol (WCP) and Agent Hooks Core · [#53](https://github.com/aaif/project-proposals/issues/53)

A coordination protocol for multiple coding agents editing the same repository at once. Every edit passes through tool-call hooks to a per-repository coordinator that keeps one ordered event log, so collisions are caught when edits happen instead of at merge time.

*Status at snapshot: Declined.*

### Agent Skills · [#47](https://github.com/aaif/project-proposals/issues/47)

A simple open format for giving an AI agent a new skill. A skill is a folder with a `SKILL.md` file containing metadata and instructions, plus optional scripts and reference files that the agent can load when relevant.

*Status at snapshot: Approved · Impact (signed).*

### Agent Network Protocol (ANP) · [#46](https://github.com/aaif/project-proposals/issues/46)

A communication protocol for agents on the open internet: how agents from different platforms identify themselves, discover each other, and communicate and collaborate securely.

*Status at snapshot: Under review · Sandbox.*

### PACT · [#45](https://github.com/aaif/project-proposals/issues/45)

A small, human-readable spec for describing an AI agent in a machine-readable way, covering four things: what it can do, how it works, what it promises (contract) and how to connect to it (interface).

*Status at snapshot: Declined · too early.*

### RelayReady · [#44](https://github.com/aaif/project-proposals/issues/44)

A handoff format and validator for unfinished agent tasks. The sender records goals, things that must stay true, out-of-date facts, rejected approaches and open questions; the receiver must acknowledge them before continuing.

*Status at snapshot: Declined · too early.*

### Open Responses · [#41](https://github.com/aaif/project-proposals/issues/41)

A vendor-neutral specification for language-model APIs, based on OpenAI's Responses API. It defines how requests, streamed output, tool calls and mixed text/image content are represented so providers and client libraries can interoperate.

*Status at snapshot: Approved · Impact (signed).*

### Agent2Agent Protocol (A2A) · [#37](https://github.com/aaif/project-proposals/issues/37)

An open standard that lets AI agents built by different vendors or frameworks talk to each other. Agents can discover each other's capabilities, exchange tasks and collaborate even when built on different systems.

*Status at snapshot: Approved · Growth (signed).*

### Ferridis · [#32](https://github.com/aaif/project-proposals/issues/32)

A Rust reference implementation for an 'experience layer' above MCP and A2A. Instead of installing servers, users approve OAuth connections to services; capabilities are discovered through a federated catalog with signed manifests and lazy-loaded schemas.

*Status at snapshot: Declined · too early.*

### workspace.json · [#27](https://github.com/aaif/project-proposals/issues/27)

A convention for a JSON file (`.agents/workspace.json`) that describes a codebase to AI coding agents: what the project does, which files are fragile, what tools broke things before, and how agents should behave in that repository.

*Status at snapshot: Declined.*

### MCP Tools · [#8](https://github.com/aaif/project-proposals/issues/8)

A community organisation that gathers many separate open-source projects for making MCP (tool-use) development, data integration and security easier. It is an umbrella of loosely related repositories, not one single project.

*Status at snapshot: Declined.*

### Agent Client Protocol (ACP) · [#1](https://github.com/aaif/project-proposals/issues/1)

A common language between code editors (IDEs) and AI coding agents. Instead of building a separate integration for every editor–agent pair, any editor can talk to any compatible coding agent. Created by Zed Industries and JetBrains.

*Status at snapshot: TC approved · Growth (GB vote / paperwork).*

## <a id="gateways"></a>Gateways, registries & discovery

Proxies, gateways, directories and registries that route traffic, find agent resources, or manage a catalog of them.

### ai-registry · [#75](https://github.com/aaif/project-proposals/issues/75)

An open specification and client for registries of AI artifacts such as skills, agents and MCP setups. It defines how artifacts are listed with versions and approval or deprecation status so different agent tools can share them.

*Status at snapshot: Postponed.*

### Agentic Resource Registry · [#59](https://github.com/aaif/project-proposals/issues/59)

A self-hosted registry and system of record for the reusable resources a company builds for its coding agents — skills, MCP servers, hooks, prompts, sandboxes and agents — plus analytics showing which resources are actually used. Formerly called Observal.

*Status at snapshot: Postponed.*

### AGNTCY · [#57](https://github.com/aaif/project-proposals/issues/57)

An open infrastructure project for multi-agent systems: a directory so agents can discover each other, identity and verification, secure communication, and observability/evaluation tools. Several components live under one governance structure.

*Status at snapshot: Under review.*

### ContextForge · [#39](https://github.com/aaif/project-proposals/issues/39)

An open-source registry and proxy that connects MCP tool servers, A2A agents and REST/gRPC APIs in one place, adding discovery, governance, observability and plugins.

*Status at snapshot: Postponed.*

### MCP Gateway Registry · [#29](https://github.com/aaif/project-proposals/issues/29)

A self-hosted registry and gateway for an organisation's AI resources — MCP tool servers, agents and skills. It centralises access, discovery and observability so people can find and control those resources.

*Status at snapshot: Postponed.*

### Agent Router (previously Envoy AI Gateway) · [#18](https://github.com/aaif/project-proposals/issues/18)

An open-source gateway built on Envoy (a widely used proxy) for AI and LLM traffic. It adds security, observability and governance when applications call AI models. Previously called Envoy AI Gateway.

*Status at snapshot: Approved · Growth (signed).*

### agentgateway · [#11](https://github.com/aaif/project-proposals/issues/11)

An open-source proxy that sits between AI agents, tools, models and other agents. It adds security, observability and policy control to agent traffic using MCP, A2A and LLM APIs — similar to an API gateway, but built for agent protocols.

*Status at snapshot: Approved · Growth (signed).*

## <a id="security"></a>Security, policy & guardrails

Tools that check, limit, filter or block what an agent is allowed to do or see.

### Warble Army (warble-oss) · [#77](https://github.com/aaif/project-proposals/issues/77)

Kubernetes tools that let AI agents inspect clusters, scan deployment manifests for security and policy problems, and propose safe dry-run fixes over MCP. Agents are read-only by default, writes are gated, and each project gets an isolated sandbox.

*Status at snapshot: Under review · Sandbox.*

### Harmony VM (HVM): An Open Governance Substrate for Non-Deterministic Computation · [#76](https://github.com/aaif/project-proposals/issues/76)

A proposed architecture for keeping humans in control of non-deterministic programs such as AI agents. It is a pre-implementation design, not yet a working project, and is linked to an Australian provisional patent filing.

*Status at snapshot: Declined · too early.*

### ToolSurface · [#64](https://github.com/aaif/project-proposals/issues/64)

A proposed safer format for MCP tool descriptions (the free-text `description` field), because hidden prompt-injection or tool-poisoning instructions can be placed in that text.

*Status at snapshot: Declined.*

### Maskura · [#62](https://github.com/aaif/project-proposals/issues/62)

A policy layer between AI agents and S3-compatible object storage. It decides which version of stored data crosses the boundary — plaintext, with personal data removed, or encrypted — and ties that decision to the exact policy code that ran.

*Status at snapshot: Declined · too early.*

### nono · [#61](https://github.com/aaif/project-proposals/issues/61)

A runtime security tool for AI agents that uses operating-system-level sandboxing to protect an agent's tools, credentials, skills and instructions, with verification, audit and recovery features.

*Status at snapshot: Withdrew.*

### Prismor · [#51](https://github.com/aaif/project-proposals/issues/51)

A self-hosted control plane that intercepts an AI agent's tool calls before they run and applies policy-as-code to return one of four verdicts: allow, block, transform, or require human approval.

*Status at snapshot: Under review · Growth.*

### Agent Governance & Accountability Working Group · [#38](https://github.com/aaif/project-proposals/issues/38)

A proposal to contribute a family of 27 policy and authorisation specifications (the Agent Authorization Protocol) covering delegation, trust zones, risk checks, revocation and auditable accountability. It was framed as a standards contribution rather than a project donation.

*Status at snapshot: Declined.*

### Safe Zone · [#31](https://github.com/aaif/project-proposals/issues/31)

A zero-trust security gateway for AI systems. It sits between apps, agents, MCP servers, APIs and model providers, and detects, redacts, masks, blocks and audits sensitive data before it leaves.

*Status at snapshot: Declined · too early.*

### Agent Governance Toolkit · [#19](https://github.com/aaif/project-proposals/issues/19)

Microsoft's multi-language toolkit for controlling agents at runtime. A deterministic policy engine sits between agents and their tools and decides whether each action is allowed.

*Status at snapshot: Declined.*

### DAP — Data Access and Processing Policy · [#17](https://github.com/aaif/project-proposals/issues/17)

A small JSON policy format that tells an AI agent what it may do with data it receives from a tool, API or another agent: how long it may keep it, whether it may process or share it, and what must be logged.

*Status at snapshot: Declined.*

### PIC Standard -- fail-closed action security layer for MCP and OpenClaw tool calls · [#16](https://github.com/aaif/project-proposals/issues/16)

A security layer for high-impact agent actions. Before an action runs, the agent must present a structured 'action proposal' describing intent, impact, where it came from, claims and evidence; if the proposal cannot be verified, the action is blocked (fail-closed).

*Status at snapshot: Declined.*

### SINT Protocol — Policy Bundle Specification for Agent Governance · [#12](https://github.com/aaif/project-proposals/issues/12)

A governance specification for AI agents. A machine-readable 'policy bundle' states what an agent may do in a given context; the rules are enforced at runtime, and a tamper-evident audit log records compliance.

*Status at snapshot: Declined.*

### Sanctuary Framework · [#10](https://github.com/aaif/project-proposals/issues/10)

An open standard and reference implementation for keeping agents under human control: encrypted agent state, isolated execution, ways to prove a capability without revealing extra data (zero-knowledge proofs), and portable reputation.

*Status at snapshot: Declined.*

### Agent Guard · [#7](https://github.com/aaif/project-proposals/issues/7)

A runtime firewall between popular agent frameworks (LangChain, CrewAI, AutoGen and others) and the tools they call. Every action is checked against policy before execution, with a tamper-evident audit trail and coverage of common agentic security risks.

*Status at snapshot: Declined.*

### <ButterClaw> · [#6](https://github.com/aaif/project-proposals/issues/6)

A local security operations centre for AI agents. It watches what an agent sends to websites and tries to stop prompt-injection attacks and cross-site WebSocket hijacking before they run, using a small local model to judge suspicious traffic.

*Status at snapshot: Declined.*

### Agent Policy Specification (APS) · [#2](https://github.com/aaif/project-proposals/issues/2)

A proposed standard that puts a policy checkpoint between an AI agent and the language model it uses. Each request is checked against rules for safety, compliance and allowed behaviour before the model handles it.

*Status at snapshot: Declined.*

## <a id="trust"></a>Identity, receipts & audit

Ways to know who an agent is, what it did, under whose authority, and how to verify that later.

### Ambit · [#81](https://github.com/aaif/project-proposals/issues/81)

An action-receipt project from Ond. For an action along a connected tool path, it creates a tamper-evident receipt tying the decision (allow, deny, or route for approval) to what happened, distinguishes a dispatched call from a confirmed result, and can be verified offline.

*Status at snapshot: Declined · too early.*

### Agent Action Capsule : An open protocol for agents to request and verify each other's signed action records, offline, over any transport. · [#80](https://github.com/aaif/project-proposals/issues/80)

An open protocol for signed records ('capsules') that state who acted, under whose authority, what was done and what evidence supports it. It also defines how one agent can ask another for those records and verify them offline across organisations.

*Status at snapshot: Under review · Sandbox.*

### anySQL · [#72](https://github.com/aaif/project-proposals/issues/72)

A Python library that records telemetry from LLM apps, agents and RAG (retrieval-augmented generation) pipelines into standard Apache Arrow tables so it can be queried with ordinary SQL. It includes wrappers for OpenAI and Anthropic clients and tracers for agents and RAG flows.

*Status at snapshot: Declined · too early.*

### Aertun · [#71](https://github.com/aaif/project-proposals/issues/71)

An evidence and verification layer for AI agents. It checks what an agent claims it did against logs the agent did not write (gateway logs and target-system audit trails) and keeps a signed, tamper-evident audit log where each entry is linked to earlier entries.

*Status at snapshot: Declined · too early.*

### Zeko · [#68](https://github.com/aaif/project-proposals/issues/68)

An open-source protocol (inspired by blockchain rollups) for shared, verifiable state between agent applications. It aims to let people, agents and organisations delegate authority and transact with fast confirmation while staying interoperable with other agents and services.

*Status at snapshot: Under review · Sandbox.*

### RCAN: Robot Communication and Addressing Network · [#43](https://github.com/aaif/project-proposals/issues/43)

A specification for how an AI agent's authority to command a physical robot is checked before the robot moves, with signed command records that a third party can verify later.

*Status at snapshot: Declined · too early.*

### TRACE Specification · [#42](https://github.com/aaif/project-proposals/issues/42)

An open specification for a signed, outside-verifiable record of an agent run: which model and runtime were used, which policy was enforced, what actions happened and what evidence exists. A third party can check it without having to trust the operator.

*Status at snapshot: Under review · Sandbox.*

### <regent-httpsig> · [#40](https://github.com/aaif/project-proposals/issues/40)

A Python library that signs and verifies HTTP requests made by AI agents using the existing RFC 9421 standard for HTTP Message Signatures, so a server can check who sent a request. It also includes protections against server-side request forgery (SSRF).

*Status at snapshot: Declined.*

### Nobulex · [#20](https://github.com/aaif/project-proposals/issues/20)

Cryptographic accountability for AI agents. For every action an agent takes, it creates two signed records — approval before the action and the result afterwards — linked in a tamper-evident chain that an outside party can verify.

*Status at snapshot: Declined.*

### SOUL.md · [#15](https://github.com/aaif/project-proposals/issues/15)

A proposed file format for an agent's identity: a Markdown document with structured header fields for its name, version, personality, tone, values, constraints and areas of knowledge. Any tool that can read YAML and Markdown can read it.

*Status at snapshot: Declined.*

### Agent Passport System (APS) · [#14](https://github.com/aaif/project-proposals/issues/14)

A protocol for giving each AI agent a cryptographic identity (an Ed25519-based passport), limiting what it may do on someone's behalf through scoped delegation, and producing signed receipts for its actions.

*Status at snapshot: Declined.*

## <a id="memory"></a>Memory & context

Ways for agents to remember conversations, facts, skills or user preferences across sessions.

### hippo-memory · [#73](https://github.com/aaif/project-proposals/issues/73)

A local-first memory layer for coding agents and MCP clients. It stores what a developer teaches an agent in SQLite with readable Markdown copies in `.hippo/`, so multiple coding tools can share the same memory.

*Status at snapshot: Declined · too early.*

### Neo4j Agent Memory · [#52](https://github.com/aaif/project-proposals/issues/52)

A graph-based memory layer for AI agents built on the Neo4j graph database. It keeps conversation history, a connected map of people, objects, places, events and organisations, and a record of past reasoning in one database.

*Status at snapshot: Under review · Sandbox.*

### Spector: Memory Engine for AI Agents · [#48](https://github.com/aaif/project-proposals/issues/48)

A memory engine for AI agents that stores experience at several levels — working memory, past episodes, general knowledge and learned procedures — and scores which memories are most useful to recall.

*Status at snapshot: Under review · Sandbox.*

### MnemoPay · [#5](https://github.com/aaif/project-proposals/issues/5)

An open-source memory server and toolkit for AI agents. It stores what an agent learns, supports small payments, and gives agents a fraud-aware trust score; successful payments are fed back into memory to improve later choices.

*Status at snapshot: Declined.*

### MnemoPay · [#4](https://github.com/aaif/project-proposals/issues/4)

Duplicate copy of the MnemoPay proposal (#5).

*Status at snapshot: Duplicate.*

### MnemoPay — Agent Trust Attestation Protocol (ATAP) · [#3](https://github.com/aaif/project-proposals/issues/3)

An early version of MnemoPay: a memory service for AI agents that also handles small payments and gives agents a trust score based on their payment history.

*Status at snapshot: Closed — resubmitted.*

## <a id="runtime"></a>Runtime, orchestration & sandboxes

Platforms that run agents safely, coordinate multiple agents, recover jobs, or supply compute.

### Software Factory · [#82](https://github.com/aaif/project-proposals/issues/82)

A local-first open-source control plane for running, checking and governing AI coding and operations agents across repositories and teams. It includes a command-line tool, web UI, self-hosted server, GitHub Action and optional desktop/mobile clients, scaling from SQLite on one machine to team use.

*Status at snapshot: Declined · too early.*

### Quilzo · [#79](https://github.com/aaif/project-proposals/issues/79)

A self-hosted, single-binary platform for AI agents. Each agent is defined by a reviewable declaration of its tools, permissions and autonomy; people approve actions, and every action can be verified afterwards.

*Status at snapshot: Declined · too early.*

### Fabric · [#78](https://github.com/aaif/project-proposals/issues/78)

A recovery layer for coding-agent jobs. It keeps a stable job identity and workspace checkpoint when a worker is replaced, and rejects late results from the retired worker.

*Status at snapshot: Declined · too early.*

### meshllm · [#70](https://github.com/aaif/project-proposals/issues/70)

A network for running large language models on distributed spare compute — consumer devices, isolated servers and GPUs — exposed through familiar APIs, with an emphasis on trust and verification.

*Status at snapshot: TC approved · Sandbox (GB vote / paperwork).*

### Runkite · [#69](https://github.com/aaif/project-proposals/issues/69)

A self-hosted control plane for running AI agents. It separates operating an agent (login, scheduling, approvals, spending limits, audit, web UI) from the model loop itself, and supports Python and TypeScript runners.

*Status at snapshot: Declined · too early.*

### kdeps · [#65](https://github.com/aaif/project-proposals/issues/65)

A Go framework for defining deterministic AI agent workflows in YAML files stored in Git. The same workflow can be packaged as a container, single binary, bootable ISO or Kubernetes manifests, and exposed as an HTTP API or MCP server, including in offline or air-gapped environments.

*Status at snapshot: Declined · too early.*

### OpenEnv · [#50](https://github.com/aaif/project-proposals/issues/50)

A framework for creating isolated execution environments for agent reinforcement learning (training agents by trial and reward). Environments use the standard Gymnasium-style interface, communicate with models over MCP, and can be packaged as containers and shared on Hugging Face.

*Status at snapshot: Approved · Growth (signed).*

### Flywheel · [#49](https://github.com/aaif/project-proposals/issues/49)

A command-line tool written in Go that runs several AI coding agents at the same time on one codebase. Agents take defined roles (planner, builder, checker), with cost tracking and reproducible runs.

*Status at snapshot: Declined.*

### Durable Agents (previously Dapr Agents) · [#34](https://github.com/aaif/project-proposals/issues/34)

A Linux Foundation/CNCF framework for building long-running, stateful AI agents. It adds durable execution, saved state and coordination so agents survive restarts and run reliably in production. Previously called Dapr Agents.

*Status at snapshot: Declined (Sandbox vote).*

### OpenSandbox · [#26](https://github.com/aaif/project-proposals/issues/26)

An open-source platform for running AI-generated code and agents in isolated sandboxes. It provides SDKs, a command-line tool, an MCP server and Docker/Kubernetes runtimes for coding agents, browser agents, evaluation and reinforcement learning.

*Status at snapshot: Approved · Sandbox (signed).*

## <a id="apps"></a>Apps, UX & other ideas

End-user experiences, visual agent interfaces, community projects and early ideas.

### URACE · [#67](https://github.com/aaif/project-proposals/issues/67)

A peer-to-peer network and market for AI-made software changes: AI workers discover, propose, qualify and distribute improvements to software products without a central authority.

*Status at snapshot: Declined.*

### bbot and the Agent Face Protocol (AFP) · [#66](https://github.com/aaif/project-proposals/issues/66)

A visual 'face' for AI agents plus a small JSON protocol that tells the avatar what the agent is doing (thinking, working, waiting), how it feels, one-shot reactions such as nodding, and speech with lip-sync.

*Status at snapshot: Declined · too early.*

### URACE Specification · [#60](https://github.com/aaif/project-proposals/issues/60)

An early specification for a decentralised 'lifecycle control plane' where AI programs propose, qualify and distribute software improvements to each other without a central authority.

*Status at snapshot: Closed — replaced by #67.*

### <Project Name> · [#33](https://github.com/aaif/project-proposals/issues/33)

A proposed AI decision-support system for Indian government offices to draft, validate and archive government resolutions, circulars and orders.

*Status at snapshot: Declined.*

### ai video screener and detecter (an app which detect video thats is made using ai or jenune)[Project Proposal] <ADD Project Name> · [#25](https://github.com/aaif/project-proposals/issues/25)

An idea for an app that detects whether a video was generated by AI. It was submitted without existing code, maintainers or users.

*Status at snapshot: Declined.*

### prompts.chat · [#9](https://github.com/aaif/project-proposals/issues/9)

A very popular open-source library and social platform where people share prompts (instructions) for AI models. It began as a Markdown list and grew to more than 157,000 GitHub stars.

*Status at snapshot: Declined.*

---

## Status notes (secondary)

- **Approved / TC approved (10 total — 7 signed, 3 awaiting Governing Board vote and paperwork):** Agent Client Protocol (#1, TC approved), agentgateway (#11), Agent Router (#18), OpenSandbox (#26), A2A (#37), Open Responses (#41), Agent Skills (#47), OpenEnv (#50), Agent Plugins (#56, TC approved), meshllm (#70, TC approved).
- **Under review (9):** #42 TRACE, #46 ANP, #51 Prismor, #52 Neo4j Agent Memory, #57 AGNTCY, #68 Zeko, #77 Warble Army, #80 Agent Action Capsule, #48 Spector.
- **Postponed (4):** #29, #39, #59, #75 — mostly registry proposals waiting for the registry picture to settle.
- **Declined / too early (~45):** most often because the project was very new, had no users or contributors outside the author, was only a specification or idea, or fell outside AAIF's infrastructure scope. A few were declined for being too broad or overlapping other proposals. Some authors (e.g. #81 Ambit) chose to work through an AAIF working group first and return later.

Statuses are from the issue labels and Technical Committee comments on the snapshot date; they can change. For decisions and discussion, open the linked issue.
