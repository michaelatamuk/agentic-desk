# AgentDescent, explained simply

**One-page summary:** [`agentdescent-onepages.svg`](agentdescent-onepages.svg). **Deck:** [`agentdescent-product-deck.pptx`](agentdescent-product-deck.pptx).

*As of 28 November 2026. Sources: the repository at `main@a52a247`, version 0.11.0, its README, architecture, concepts, data model, start, results, algorithms and release notes. AgentDescent is built by another team in the company. This note is context, not our roadmap.*

## The short version

- **AgentDescent improves an agent artifact against your own examples.** The artifact can be a prompt, a skill directory, a skill library, an agent directory, agent code or a host plugin.
- It runs **N workers in parallel**. Each worker starts from a version of the artifact, runs tasks, and returns a **diff plus an evidence card**.
- One **aggregator** filters stale diffs, resolves conflicts, fuses complementary ones, checks the audit gate, and accepts a change only through a statistical test.
- Accepted changes go into a **git-backed ledger** with a `dev` branch for fast merges and a `stable` branch for confirmed changes.
- It is used from **Python** with one `evolve()` call, from the **CLI** with a spec, or from **Claude Code, Codex, OpenCode, DeepSeek Harness and Grok Bot** through MCP.
- It is a **research reference implementation**, MIT licensed, version 0.11.0. It edits artifacts, not model weights.

## The problem it addresses

A serial self-improvement loop makes one change per round:

```text
rollout -> propose -> evaluate -> merge -> repeat
```

For agent tasks, the rollout and evaluation are expensive. The improvement rate is capped at one diff per iteration. AgentDescent's bet is that the bottleneck is often **throughput**, not proposal quality, so it runs many workers at once and merges their diffs.

The premise is a **hypothesis**, not consensus. It pays off only when high-value diffs are being wasted in a serial queue and verifier reliability does not collapse first. The L0 governance layer and the audit gate exist to protect the second condition.

## The loop

1. A **TaskScheduler** leases tasks to workers.
2. Each **worker** takes a ledger snapshot, runs the artifact on its tasks, and proposes a **Diff** with an **EvidenceCard**.
3. The **EvidenceBuffer** groups diffs by artifact.
4. The **Aggregator** runs the merge pipeline: staleness filter, conflict resolution, fusion, audit gate and Beta acceptance, then a CAS commit.
5. The **Ledger** stores the winner in git and broadcasts the changed artifact to workers.

The repository's own architecture diagram is in [`assets/agentdescent-architecture.png`](assets/agentdescent-architecture.png).

## A diff is not a gradient

A diff is proposed against a **version**, and the artifact may have moved by the time it is merged. So a diff carries:

- **ops**: a key to new value map, the space the optimizer reasons over.
- **contract_breaking**: whether the change breaks the artifact contract.
- **author**: which worker produced it.
- **base version**: supplied through the evidence and version vector.

Two diffs with disjoint keys are **fused**. Two diffs with the same key and different values **contradict** and are resolved on held-out score. A stale diff is accepted, rebased and re-verified, or discarded.

## The aggregator

The merge pipeline is the optimizer:

| Step | What it does |
|---|---|
| **Staleness filter** | compares the diff's base version with the current head |
| **Conflict resolution** | drops contradictions, keeps one value per key |
| **Fusion** | merges complementary diffs into one candidate |
| **Audit gate** | an oracle may veto a merge that trips the governance rule |
| **Beta acceptance** | accepts when the posterior probability of a gain is high enough |
| **Commit** | writes one artifact per merge with compare-and-swap |

The **verifier** has three layers: rule (cheap subset), learned (noisy with uncertainty), and oracle (ground truth, budgeted). The cheap subset is fixed for the run, so candidates are always compared on the same tasks.

## What can be evolved

| Artifact | What changes |
|---|---|
| **Text / prompt** | a system instruction or one text slot |
| **Skill directory** | a `SKILL.md` and its reference files |
| **Skill library** | several skills edited together |
| **Agent directory** | a workspace of files |
| **Agent code** | the agent's own implementation |
| **Host plugin** | a Claude Code, Codex or DSH integration |

The same loop works on all six because the artifact only has to implement `diff`, `apply` and `evidence_eval`.

## Using it

**Python.** Three callbacks are the contract: `run`, `reward`, and `propose`. `evolve()` takes tasks, the callbacks, rounds, worker count and concurrency.

**CLI.** The default path is:

```bash
agentdescent init ./my-skill --data cases.jsonl --out spec.json --model <model>
agentdescent plan spec.json --probe
agentdescent evolve spec.json --max-calls N
agentdescent show <run_id>
agentdescent apply <run_id> --dry-run
```

`plan` validates and prices the run; `--probe` makes one minimal model call per model before a run exists. `apply` writes back only after a backup.

**Agent hosts.** The MCP server exposes the same path as `doctor -> plan -> start -> apply`. It works from Claude Code, Codex, OpenCode, DeepSeek Harness and Grok Bot. Advanced tools stay hidden unless the server starts with `--advanced`.

## Algorithms

The repository ports **23 published algorithms** onto the same loop, including GEPA, ACE, EvoSkill, SkillOpt, ADAS, DGM, OpenEvolve, Reflexion, TextGrad, Voyager, PromptBreeder, AFlow, Self-Refine, SICA, Godel Agent, SkillWeaver, Absolute Zero, R-Zero, Agent0, gskill, Dynamic Cheatsheet, Genesis and ERA.

A named algorithm is a **mechanism slice**: it swaps the strategy, selection or acceptance policy, not the whole engine. A same-name example under `examples/` is a separate research port.

## Measured results

- **HotpotQA**: 40 items, 12 held out. A one-call `evolve()` run took held-out exact match from **0.167 (2/12) to 0.583 (7/12)**.
- **Offline demo**: a skill with the wrong CSV column goes from **0.000 to 1.000** held-out reward and learns `COLUMN: amount`.
- The results page records the setting, the caveats and the runs where there was nothing left to learn.

## Status and limits

- **Version 0.11.0**, MIT, Python 3.9+; the MCP extra needs Python 3.10+.
- **Research reference implementation**, not a production system.
- The throughput premise is a **testable hypothesis**; the measured results cover selected tasks, not a leaderboard.
- It edits artifacts, not model weights; you supply the model, the tasks and the verifier.
- Three PPO/GRPO decision rules are implemented but **not validated** and are off by default.
- Some scheduling components are not on the default path: the audit priority queue has no consumer, the resume queue resumes nothing, and `commit_atomic` is unused by the engines.
- A real run calls a paid model provider; the offline demo replaces only the model.
- `apply` writes to the target directory. It backs up first, and `--dry-run` previews the write.

## November 2026

Three releases and 336 commits:

- **0.9.0 (6 November)**: platform cycle (`RSIPlatform`), capability archive and scout, budgeted search, `algorithms run`, release/ops/tenancy.
- **0.10.0 (13 November)**: skill libraries, GitHub publish and review, skill bank, HGM planner, harness manifest.
- **0.11.0 (20 November)**: portable snapshots, run call cap, `plan --probe`, pilot and telemetry, `ArtifactSearch`.

## What is next

No dated roadmap was found. The open issues and unreleased changelog fragments point to:

- **Pilot evidence**: one evidence-bound decision surface, a claim audit, cross-model transfer (#937, #942, #948).
- **Host-worker guard**: nested-run refusal, write-dir confinement, per-ticket budget (#963, #1082).
- **DSH long-run handoff**: detached run and a waiting report (#964, #965).
- **Postgres run store** (#921).
- **PPO/GRPO decision rules** (#76) and **multi-lineage** starting points (#150).
- **First-run safety**: call caps, probes and clearer `next` steps (unreleased fragments).

An issue is a proposal, not a commitment.

## Sources

- README: <https://github.com/ThinkFlowLab/agentdescent>
- Architecture: `docs/architecture.md`
- Concepts: `docs/concepts.md`
- Data model: `docs/data-model.md`
- Start and CLI: `docs/start.md`, `docs/mcp-path-a.md`
- Results: `docs/results.md`, `docs/self-evolution-examples.md`
- Releases: `CHANGELOG.md`, `changelog.d/`


