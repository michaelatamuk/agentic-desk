# AAIF project proposals — full landscape

*Snapshot: 17 December 2026. Source: [aaif/project-proposals](https://github.com/aaif/project-proposals/issues) — all 72 non-PR proposal issues (#1–#82; missing numbers are PRs or non-proposal items). Outcomes taken from issue labels and Technical Committee comments on the snapshot date.*

This is a study list of what people are proposing to the Agentic AI Foundation (AAIF), including rejected and too-early submissions. Each entry is grouped by primary theme; descriptions are short paraphrases of the proposals, not endorsements. Follow the issue number link to read the original application and full discussion.

## At a glance

| Outcome | Count |
|---|---:|
| Approved / signed | 7 |
| TC approved (GB vote / paperwork) | 3 |
| Under review | 9 |
| Postponed | 4 |
| Too early / declined | 19 |
| Declined | 26 |
| Duplicate | 1 |
| Withdrew | 1 |
| Closed / other | 2 |
| **Total** | **72** |

### Category overview

| Category | Proposals | Accepted / advancing | Under review | Postponed | Declined / too early / other |
|---|---:|---:|---:|---:|---:|
| [Protocols, interoperability & standards](#protocols) | 16 | 5 | 1 | 0 | 10 |
| [Gateways, registries & discovery](#gateways) | 7 | 2 | 1 | 4 | 0 |
| [Security, policy & runtime guardrails](#security) | 16 | 0 | 2 | 0 | 14 |
| [Identity, provenance & accountability](#trust) | 11 | 0 | 3 | 0 | 8 |
| [Memory, context & knowledge](#memory) | 6 | 0 | 2 | 0 | 4 |
| [Runtime, orchestration & execution infrastructure](#runtime) | 10 | 3 | 0 | 0 | 7 |
| [Agent UX, apps & community ideas](#apps) | 6 | 0 | 0 | 0 | 6 |

## What the list shows

- **This is an infrastructure/standards venue, not a consumer-app venue.** Almost all proposals fall into protocols, gateways/registries, security/policy, identity/provenance, memory, runtime/orchestration. End-user apps are rare (#9 prompts.chat, #25, #33, #66) and were declined or too early; one consumer-adjacent web UI was declined as a venue question. A travel planner like TripWise would be an outlier unless framed around a reusable agent-safety mechanism.
- **Accepted projects look like real standards/runtimes with multi-organisation backing:** A2A (#37), ACP (#1), Agent Skills (#47), Open Responses (#41), OpenEnv (#50), agentgateway (#11), Agent Router (#18), OpenSandbox (#26), Agent Plugins (#56), meshllm (#70). Several were already Linux Foundation/ecosystem projects or had cross-vendor maintainers and external contributors.
- **The dominant rejection reason is 'Too Early' — not quality, but outside signal.** In the recent wave (Nov–Dec 2026), #79 Quilzo, #78 Fabric, #71 Aertun, #69 Runkite, #65 kdeps, #54 legacy2mcp, #73 hippo-memory, #72 anySQL, #82 Software Factory and #81 Ambit were all declined for a short public track record and/or no users, contributors, implementers or evaluators outside the author's project. Two independent proposals (#71, #79) came from the same solo author; #81 Ambit chose to go through a working group first.
- **Technical quality alone is not enough.** Several declined proposals were explicitly praised for careful engineering (#31 Safe Zone, #32 Ferridis, #49 Flywheel, #53 WCP, #54 legacy2mcp) but still failed on outside signal, public history or stage fit.
- **Other decline reasons:** spec-in-isolation/pre-implementation (#17 DAP, #33 GovGR, #76 Harmony VM, #25), out of scope for AAIF's infrastructure layer (#74 sources-lib, #67 URACE, #9 prompts.chat), missing source code/binaries only (#63 OTS), umbrella/too-broad scope (#8 MCP Tools, #19 Agent Governance Toolkit), refusal to transfer trademarks/domain or standards-contribution model (#38), overlap/registry fragmentation (#29, #59, #75 postponed), and Growth-stage evidence not meeting the bar in earlier 2026 reviews (#2, #5, #7, #10, #12, #14, #15, #16, #20).
- **What gets accepted at Sandbox/Growth:** working implementation, public repo and open-source license, roughly 3+ months of public history, outside contributors/users/implementers, multi-organisation maintainership, clear governance, willingness to transfer project assets, and a clear relation to existing AAIF projects/workstreams. Recent policy added Sandbox (earlier 2026 reviews note there was no Sandbox tier yet, which explains some older declines like #27).
- **Recurring technical themes:**
  - identity, signed receipts, provenance and audit of agent actions (#80, #81, #42, #71, #20, #14, #40, #43, #68);
  - policy enforcement/firewalls/guardrails (#51 Prismor, #19, #12 SINT, #16 PIC, #17 DAP, #7, #31, #62, #77);
  - memory layers (#52 Neo4j Agent Memory, #48 Spector, #73 hippo-memory, #5 MnemoPay);
  - registries/gateways for MCP and agent resources (#11, #18, #29, #39, #57, #59, #75);
  - sandboxes and orchestration (#26 OpenSandbox, #34 Durable Agents, #50 OpenEnv, #69 Runkite, #82 Software Factory, #79 Quilzo);
  - formats/skills/plugins (#47 Agent Skills, #56 Agent Plugins, #46 ANP, #45 PACT, #1 ACP, #37 A2A).

---

## <a id="protocols"></a>Protocols, interoperability & standards

Specifications and formats that let agents, tools, models or codebases interoperate.

| # | Project | Outcome / note | What it is |
|---:|---|---|---|
| [#74](https://github.com/aaif/project-proposals/issues/74) | **sources-lib** | Declined — scope: general integration library, not agentic infrastructure layer | sources-lib: Rust crate providing a uniform `SourceAdapter` protocol over files, shell, HTTP, Git/GitHub, databases, metrics, MCP servers and A2A agents, with a JSON-RPC MCP sidecar and Axum HTTP control plane. |
| [#63](https://github.com/aaif/project-proposals/issues/63) | **Open Tool Specification (OTS)** | Declined — binaries only/no source code; short history | Open Tool Specification (OTS): declarative, language-agnostic, contract-first specification for MCP tools, resources and prompts — 'OpenAPI for MCP capabilities'. |
| [#56](https://github.com/aaif/project-proposals/issues/56) | **Agent Plugins** | TC Approved · Growth (GB vote, paperwork unsigned) | Agent Plugins: open vendor-neutral standard for packaging reusable agent extensions (Agent Skills + MCP server configurations) into distributable plugins across compatible clients. |
| [#55](https://github.com/aaif/project-proposals/issues/55) | **agentproto-privacy-preserving-dialog-recovery** | Too Early · Declined — repo created hours before filing; no public history | agentproto privacy-preserving dialog recovery: research prototype for reliable multi-agent communication and dialog recovery across independent administrative domains with authorization enforcement. |
| [#54](https://github.com/aaif/project-proposals/issues/54) | **legacy2mcp** | Too Early · Declined — good safety design and outside contributors arriving, but repo too new | legacy2mcp: generates typed MCP servers/tools from legacy enterprise systems (SOAP/WSDL, relational databases, older REST APIs); validates every call and never lets the LLM write SQL. |
| [#53](https://github.com/aaif/project-proposals/issues/53) | **Weft Coordination Protocol (WCP) and Agent Hooks Core** | Declined — right direction; advised to build on OWASP ACS and via AAIF working groups; too early | Weft Coordination Protocol (WCP) + Agent Hooks Core: moves multi-agent code-collision detection to edit time via pre/post tool-call hooks and a per-repository ordered event log. |
| [#47](https://github.com/aaif/project-proposals/issues/47) | **Agent Skills** | Approved · Impact (signed) | Agent Skills: lightweight open format for extending agents with a folder containing `SKILL.md` metadata/instructions plus optional scripts and resources. |
| [#46](https://github.com/aaif/project-proposals/issues/46) | **Agent Network Protocol (ANP)** | Under Review · Sandbox | Agent Network Protocol (ANP): communication protocol stack for agents on the open Internet — cross-platform identity, discovery, secure communication and collaboration. |
| [#45](https://github.com/aaif/project-proposals/issues/45) | **PACT** | Too Early · Declined — short track record / outside signal | PACT: small, human-readable vendor-neutral spec describing an AI agent via capability, cognition, contract and interface fields; designed not to replace A2A/MCP/ANP. |
| [#44](https://github.com/aaif/project-proposals/issues/44) | **RelayReady** | Too Early · Declined — repo/org created an hour before filing; no outside history | RelayReady: portable handoff/readback contract plus deterministic validator for unfinished agent tasks — goals, invariants, stale facts, rejected approaches, open human questions. |
| [#41](https://github.com/aaif/project-proposals/issues/41) | **Open Responses** | Approved · Impact (signed) | Open Responses: vendor-neutral specification and conformance project for LLM APIs derived from the OpenAI Responses API — requests, output items, multimodal content, tool calls, streaming. |
| [#37](https://github.com/aaif/project-proposals/issues/37) | **Agent2Agent Protocol (A2A)** | Approved · Growth (signed; already LF project) | Agent2Agent Protocol (A2A): open standard for communication and interoperability between independent, potentially opaque agent systems — discovery, interaction model, secure collaboration. |
| [#32](https://github.com/aaif/project-proposals/issues/32) | **Ferridis** | Too Early · Declined — careful engineering, but short track record / outside signal | Ferridis: Rust reference design for an experience layer above MCP/A2A — user-authorized OAuth connections, federated capability mesh, lazy-loaded schemas and manifest signing. |
| [#27](https://github.com/aaif/project-proposals/issues/27) | **workspace.json** | Declined — requested Sandbox when AAIF had only Growth entry; not a working project fit | workspace.json: convention/spec for structured codebase intelligence (`.agents/workspace.json`) describing fragile files, past AI breakage and project-specific agent rules. |
| [#8](https://github.com/aaif/project-proposals/issues/8) | **MCP Tools** | Declined — umbrella of loosely related projects; too early, no roadmap/production deployments | MCP Tools: community organisation and umbrella of multiple MCP development/data-integration projects. |
| [#1](https://github.com/aaif/project-proposals/issues/1) | **Agent Client Protocol (ACP)** | TC Approved · Growth (GB vote, paperwork unsigned) | Agent Client Protocol (ACP): standardises communication between code editors/IDEs and AI coding agents (like LSP for agents); created by Zed Industries with JetBrains. |

## <a id="gateways"></a>Gateways, registries & discovery

Proxies, gateways, directories and registries that route, discover or govern agent resources.

| # | Project | Outcome / note | What it is |
|---:|---|---|---|
| [#75](https://github.com/aaif/project-proposals/issues/75) | **ai-registry** | Postponed — registry landscape not settled; outside engagement praised | ai-registry: Apache-2.0 spec for interoperable registries of AI artifacts (versions, approval/deprecation status) plus an open-source `aireg` client syncing artifacts across agent harnesses. |
| [#59](https://github.com/aaif/project-proposals/issues/59) | **Agentic Resource Registry** | Postponed — overlaps three other registry proposals | Agentic Resource Registry (formerly Observal): Apache-2.0 self-hosted registry/system of record for Agent Skills, MCP servers, hooks, prompts, sandboxes and agents, plus usage insights. |
| [#57](https://github.com/aaif/project-proposals/issues/57) | **AGNTCY** | Under Review | AGNTCY: open infrastructure for multi-agent systems — Agent Directory discovery, agent identity, secure communication and observability/evaluation (OASF), with its own governance. |
| [#39](https://github.com/aaif/project-proposals/issues/39) | **ContextForge Hosted Project Application** | Postponed — registry/gateway landscape not settled | ContextForge: open-source registry and proxy federating MCP, A2A and REST/gRPC APIs with centralised governance, discovery, observability and plugins. |
| [#29](https://github.com/aaif/project-proposals/issues/29) | **MCP Gateway Registry** | Postponed — registry/gateway landscape not settled (4 registry proposals) | MCP Gateway Registry: unified platform centralising MCP servers, AI agents and skills with registry/gateway, discovery, governance and observability. |
| [#18](https://github.com/aaif/project-proposals/issues/18) | **Agent Router (previously Envoy AI Gateway)** | Approved · Growth (signed; renamed from Envoy AI Gateway) | Agent Router (previously Envoy AI Gateway): Envoy-based gateway for LLM/AI inference traffic at enterprise scale, with security, observability and governance. |
| [#11](https://github.com/aaif/project-proposals/issues/11) | **agentgateway** | Approved · Growth (signed) | agentgateway: open-source AI-native proxy for agent-to-LLM, agent-to-tool and agent-to-agent traffic; works as MCP, A2A, LLM or inference gateway with security and observability. |

## <a id="security"></a>Security, policy & runtime guardrails

Policy engines, firewalls, privacy filters, governance frameworks and runtime security.

| # | Project | Outcome / note | What it is |
|---:|---|---|---|
| [#77](https://github.com/aaif/project-proposals/issues/77) | **Warble Army (warble-oss)** | Under Review · Sandbox | Warble Army (warble-oss): Kubernetes tools letting agents observe clusters, scan manifests for policy/security issues and propose dry-run fixes safely over MCP — read-only default, guarded LLM fallback, gated writes and per-project sandboxes. |
| [#76](https://github.com/aaif/project-proposals/issues/76) | **Harmony VM (HVM): An Open Governance Substrate for Non-Deterministic Computation** | Too Early · Declined — pre-implementation; no working code/repo/license/contributors | Harmony VM (HVM): proposed vendor-neutral computational governance architecture preserving human authority over non-deterministic computation; pre-implementation and subject of an Australian provisional patent. |
| [#64](https://github.com/aaif/project-proposals/issues/64) | **ToolSurface** | Declined — spec repo created minutes before filing; short track record | ToolSurface: open specification for safe MCP tool `description` fields, targeting prompt-injection and tool-poisoning payloads hidden in free-text descriptions. |
| [#62](https://github.com/aaif/project-proposals/issues/62) | **Maskura** | Too Early · Declined — no outside signal beyond the project itself | Maskura: open-source policy boundary between agents and S3-compatible object storage — plaintext, PII-filtered or envelope-encrypted representations bound to the exact policy code. |
| [#61](https://github.com/aaif/project-proposals/issues/61) | **nono** | Withdrew | nono: agent runtime security tool using kernel-enforced sandboxing to protect agents, tools, credentials, skills and instructions, with verification, audit and recovery. |
| [#51](https://github.com/aaif/project-proposals/issues/51) | **Prismor** | Under Review · Growth | Prismor: Apache-2.0 self-hosted control plane intercepting agent tool calls before execution and returning allow/block/transform/approval verdicts from policy-as-code. |
| [#38](https://github.com/aaif/project-proposals/issues/38) | **Agent Governance & Accountability Working Group** | Declined — standards/working-group contribution, not project donation; refused trademark/domain transfer | Agent Governance & Accountability Working Group: proposed standards contribution (Agent Authorization Protocol with 27 specs) for authorization, delegation, risk/policy enforcement and auditable accountability. |
| [#31](https://github.com/aaif/project-proposals/issues/31) | **Safe Zone** | Too Early · Declined — outside signal lacking despite good engineering | Safe Zone: open-source zero-trust security, privacy and policy enforcement gateway between apps/agents/MCP servers/models; detects, redacts, masks, blocks and audits sensitive data. |
| [#19](https://github.com/aaif/project-proposals/issues/19) | **Agent Governance Toolkit** | Declined — repo too broad/mixed adoption; hard to govern or know where to start | Agent Governance Toolkit: Microsoft's MIT multi-language runtime governance framework for agents with a deterministic policy engine intercepting tool calls. |
| [#17](https://github.com/aaif/project-proposals/issues/17) | **DAP - Data Access and Processing Policy (supporting all protocols, all governance framework and all platforms)** | Declined — spec-in-isolation / pre-implementation; expects working project | DAP (Data Access and Processing Policy): declarative 10-field JSON policy telling an agent what it may do with received data — retention, processing, sharing, logging. |
| [#16](https://github.com/aaif/project-proposals/issues/16) | **PIC Standard -- fail-closed action security layer for MCP and OpenClaw tool calls** | Declined — technical thesis praised, but Growth criteria not met | PIC Standard (Provenance & Intent Contracts): fail-closed pre-execution verification layer for high-impact agent actions, requiring a structured Action Proposal (intent, impact, provenance, claims, evidence). |
| [#12](https://github.com/aaif/project-proposals/issues/12) | **SINT Protocol — Policy Bundle Specification for Agent Governance** | Declined — Growth evidence insufficient; at that time no Sandbox path | SINT Protocol: machine-readable Policy Bundle specification for agent governance with runtime enforcement and tamper-evident hash-chained audit trails. |
| [#10](https://github.com/aaif/project-proposals/issues/10) | **Sanctuary Framework** | Declined — solo-maintained, no external code contributions, limited production deployment | Sanctuary Framework: open standard + reference implementation for agent sovereignty/governance: encrypted runtime state, sandbox isolation, selective disclosure and portable reputation. |
| [#7](https://github.com/aaif/project-proposals/issues/7) | **Agent Guard** | Declined — multi-org maintainership and adoption not demonstrated | Agent Guard: runtime governance firewall between agent frameworks and tools; policy-checks each action and keeps a hash-chained audit trail. |
| [#6](https://github.com/aaif/project-proposals/issues/6) | **<ButterClaw>** | Declined — no cross-org contributors; limited adoption; stage confusion (no Sandbox then) | ButterClaw: local-first probabilistic SOC and kinetic-response layer for autonomous agents, catching obfuscated prompt injections and cross-site WebSocket hijacking before execution. |
| [#2](https://github.com/aaif/project-proposals/issues/2) | **Add APS (Agent Policy Specification)** | Declined — solo founder; needed multi-org maintainers, production adoption and landed governance | Agent Policy Specification (APS): standard interception layer between AI agents and LLM runtimes for policy evaluation, safety and compliance. |

## <a id="trust"></a>Identity, provenance & accountability

Identity, signing, receipts, audit trails, observability and third-party-verifiable records.

| # | Project | Outcome / note | What it is |
|---:|---|---|---|
| [#81](https://github.com/aaif/project-proposals/issues/81) | **Ambit** | Too Early · Declined — author moving to working group first; resubmit after outside work | Ambit: open action-receipt project from Ond — tamper-evident, offline-verifiable receipts binding pre-action allow/deny/approval decisions to dispatched actions and outcomes (including unknown outcomes). |
| [#80](https://github.com/aaif/project-proposals/issues/80) | **Agent Action Capsule : An open protocol for agents to request and verify each other's signed action records, offline, over any transport.** | Under Review · Sandbox | Agent Action Capsule: open protocol for signed records ('capsules') of who acted, under what authority, what was done and what evidence backs it; includes requests for offline verification across organisations. |
| [#72](https://github.com/aaif/project-proposals/issues/72) | **anySQL** | Too Early · Declined — commits on only 7 days; no outside signal | anySQL: Python library recording LLM/agent/RAG telemetry into canonical Apache Arrow tables queryable with SQL; transparent OpenAI/Anthropic wrappers and agent/RAG tracers. |
| [#71](https://github.com/aaif/project-proposals/issues/71) | **Aertun** | Too Early · Declined — short track record; no outside signal | Aertun: open self-hosted evidence and verification layer for AI agents — checks what agents claim they did against gateway logs and target-system audit trails, with hash-chained Merkle audit logs. |
| [#68](https://github.com/aaif/project-proposals/issues/68) | **Zeko** | Under Review · Sandbox | Zeko: open-source agentic rollup protocol for verifiable shared state across agent applications, enabling people, agents and organisations to delegate authority and interoperate. |
| [#43](https://github.com/aaif/project-proposals/issues/43) | **RCAN: Robot Communication and Addressing Network** | Too Early · Declined — no independent signal (no forks; all issues/PRs own) | RCAN (Robot Communication and Addressing Network): CC BY 4.0 spec for checking and recording an AI agent's authority to act on a physical robot via signed command envelopes. |
| [#42](https://github.com/aaif/project-proposals/issues/42) | **TRACE Specification** | Under Review · Sandbox | TRACE Specification: open spec for a signed, third-party-verifiable Trust Record of an agent run: model digest, runtime measurement, policy hash, actions and evidence. |
| [#40](https://github.com/aaif/project-proposals/issues/40) | **<regent-httpsig>** | Declined — short repo history, no outside signal | regent-httpsig: Python library implementing RFC 9421 HTTP Message Signatures to sign/verify autonomous agent HTTP traffic, with SSRF guards on key-directory fetching. |
| [#20](https://github.com/aaif/project-proposals/issues/20) | **Nobulex** | Declined — Growth criteria evidence not supported | Nobulex: cryptographic accountability infrastructure emitting bilateral Ed25519 receipts per agent action (pre-execution authorization + post-execution result), hash-chained with RFC 8785 canonicalization. |
| [#15](https://github.com/aaif/project-proposals/issues/15) | **SOUL.md** | Declined — technical thesis praised, but Growth criteria not met | SOUL.md: open Markdown + YAML-frontmatter format for persistent agent identity (name, semver, personality, tone, values, constraints, knowledge domains). |
| [#14](https://github.com/aaif/project-proposals/issues/14) | **Agent Passport System (APS): Cryptographic Identity and Delegation for AI Agents** | Declined — Growth criteria evidence not supported | Agent Passport System (APS): Ed25519-anchored cryptographic agent passports, scoped delegation and signed accountability receipts with attestation grades G0–G3. |

## <a id="memory"></a>Memory, context & knowledge

Memory layers, knowledge stores, context conventions and payment-memory experiments.

| # | Project | Outcome / note | What it is |
|---:|---|---|---|
| [#73](https://github.com/aaif/project-proposals/issues/73) | **hippo-memory** | Too Early · Declined — npm growth real, but no named outside user/implementer/evaluator | hippo-memory: MIT local-first memory layer for coding agents and MCP clients; writes to SQLite plus git-committable Markdown mirrors in `.hippo/`, shared across Claude Code, Codex, Cursor, OpenCode and others. |
| [#52](https://github.com/aaif/project-proposals/issues/52) | **Neo4j Agent Memory** | Under Review · Sandbox | Neo4j Agent Memory: graph-native memory layer giving agents short-term conversation memory, a long-term knowledge graph (POLE+O model) and reasoning memory in one property graph. |
| [#48](https://github.com/aaif/project-proposals/issues/48) | **Spector: Memory Engine for AI Agents** | Under Review · Sandbox | Spector: cognitive memory engine for autonomous agents — working, episodic, semantic and procedural memory tiers with power-law recall scoring. |
| [#5](https://github.com/aaif/project-proposals/issues/5) | **MnemoPay** | Declined — solo lead; no multi-org maintainers or verified production deployments | MnemoPay: open-source MCP server + SDK for persistent cognitive memory, micropayments and fraud-aware trust scoring with a payment-memory feedback loop. |
| [#4](https://github.com/aaif/project-proposals/issues/4) | **MnemoPay** | Duplicate — closed | MnemoPay: duplicate submission of the same MCP memory/payments/trust proposal. |
| [#3](https://github.com/aaif/project-proposals/issues/3) | **MnemoPay — Agent Trust Attestation Protocol (ATAP)** | Closed by author — resubmitted via template | MnemoPay — Agent Trust Attestation Protocol (ATAP): early version of the MnemoPay MCP memory + micropayments + trust-scoring proposal. |

## <a id="runtime"></a>Runtime, orchestration & execution infrastructure

Sandboxes, control planes, workflow engines, job recovery and distributed compute.

| # | Project | Outcome / note | What it is |
|---:|---|---|---|
| [#82](https://github.com/aaif/project-proposals/issues/82) | **Software Factory** | Too Early · Declined — repo 22 days old; first release day before; no outside signal | Software Factory: local-first open-source control plane for running, verifying and governing AI coding/operations agents across repos and teams; ships CLI, web UI, self-hosted server, GitHub Action and optional clients. |
| [#79](https://github.com/aaif/project-proposals/issues/79) | **Quilzo** | Too Early · Declined — no outside users/contributors; all commits/issues/PRs own or Dependabot | Quilzo: self-hosted single Go binary where AI agents work under reviewable declarations and people decide what matters; every action can be proved afterwards. |
| [#78](https://github.com/aaif/project-proposals/issues/78) | **Fabric** | Too Early · Declined — repo public 42 days; no outside signal besides Dependabot | Fabric: MIT recovery layer for coding-agent jobs — retains stable job identity and acknowledged workspace checkpoint across worker replacement and refuses results from retired attempts. |
| [#70](https://github.com/aaif/project-proposals/issues/70) | **meshllm** | TC Approved · Sandbox (GB vote, paperwork unsigned) | meshllm: distributed compute network for LLM inference using edge/consumer devices, isolated servers and spare GPUs, with standard APIs and a trust/verification story. |
| [#69](https://github.com/aaif/project-proposals/issues/69) | **Runkite** | Too Early · Declined — compressed public history; outside signal lacking | Runkite: Apache-2.0 self-hosted control plane separating agent operation from the model loop — auth, run admission/dispatch, connectors, human approval, spend accounting, audit and ops UI; Python/TypeScript runners. |
| [#65](https://github.com/aaif/project-proposals/issues/65) | **kdeps** | Too Early · Declined — no outside contributors or use yet | kdeps: Go declarative, git-native YAML framework for deterministic AI agent workflows with orchestration and air-gapped deployment as container, binary, bootable ISO or Kubernetes manifests; workflows expose HTTP APIs or MCP servers. |
| [#50](https://github.com/aaif/project-proposals/issues/50) | **OpenEnv** | Approved · Growth (signed) | OpenEnv: framework for isolated execution environments for agentic reinforcement learning — Gymnasium-style APIs (`reset`, `step`, `state`) using MCP between model and environment, packaged as containers on Hugging Face Hub. |
| [#49](https://github.com/aaif/project-proposals/issues/49) | **Flywheel** | Declined — <3 months public history; all commits own/release bot, no outside signal | Flywheel: Go CLI orchestrating multiple AI coding agents concurrently on one codebase with planner/builder/checker seats, per-unit cost tracking and reproducible runs. |
| [#34](https://github.com/aaif/project-proposals/issues/34) | **Durable Agents (previously Dapr Agents)** | Declined — TC vote failed at Sandbox; technical work liked and resubmission welcomed | Durable Agents (previously Dapr Agents): Linux Foundation/CNCF framework for stateful, long-running AI agents with durable execution, state management and multi-agent coordination. |
| [#26](https://github.com/aaif/project-proposals/issues/26) | **OpenSandbox** | Approved · Sandbox (signed) | OpenSandbox: general-purpose sandbox platform for AI applications — multi-language SDKs, sandbox lifecycle/execution APIs, CLI, MCP server, Docker/Kubernetes runtimes. |

## <a id="apps"></a>Agent UX, apps & community ideas

End-user experiences, community content, governance proposals and early ideas.

| # | Project | Outcome / note | What it is |
|---:|---|---|---|
| [#67](https://github.com/aaif/project-proposals/issues/67) | **URACE Project Proposal** | Declined — scope: market for agent-made code changes, not AAIF infrastructure | URACE: peer-to-peer lifecycle control plane / market where AI executors collaboratively discover, propose, qualify and distribute software improvements. |
| [#66](https://github.com/aaif/project-proposals/issues/66) | **bbot and the Agent Face Protocol (AFP)** | Too Early · Declined — sporadic short history; no outside signal | bbot and Agent Face Protocol (AFP): transport-agnostic JSON protocol for an agent to show state, emotions, one-shot reactions and lip-synced speech; bbot provides the face. |
| [#60](https://github.com/aaif/project-proposals/issues/60) | **URACE Specification** | Closed (unlabeled) — superseded by author's later URACE #67 | URACE Specification: early specification for a decentralised lifecycle control plane where AI executors propose, qualify and distribute software improvements (same author later filed #67). |
| [#33](https://github.com/aaif/project-proposals/issues/33) | **<Project Name>** | Declined — spec-in-isolation / pre-implementation idea | GovGR AI: modular AI decision-support system for drafting, validating and archiving government resolutions and circulars in India. |
| [#25](https://github.com/aaif/project-proposals/issues/25) | **ai video screener and detecter (an app which detect video thats is made using ai or jenune)[Project Proposal] <ADD Project Name>** | Declined — idea only; no working project, code, contributors or users | AI video screener/detector: an idea for an app that classifies AI-generated vs real videos; no existing project/code/contributors. |
| [#9](https://github.com/aaif/project-proposals/issues/9) | **prompts.chat** | Declined — venue question: community prompt library/data, not infrastructure | prompts.chat: large open-source prompt library and community sharing platform (157k+ stars). |

