# Agentic Stack

A general, bottom-up map of the agentic industry. Read the layers in order. Each layer only uses concepts introduced in earlier layers, except where a page explicitly marks a parallel branch.

## How to read

1. Start at layer 01 and go up.
2. Read the short page, then look at the one visual attached to it.
3. Use [`matrix.md`](matrix.md) when you need the full category list.
4. The 14 folders are a reading order, not one strict chain. See [`00-dependencies.md`](00-dependencies.md) for branches and siblings.
5. Cross-cutting concerns are read **after** all 14 layers.

## The sequence

| # | Layer | Categories | What it adds |
|---|---|---:|---|
| 01 | [Compute](01-compute/) | 8 | The machine and how to program it: silicon, memory, interconnects, drivers, kernels. |
| 02 | [Infrastructure & Orchestration](02-infrastructure-orchestration/) | 9 | Where capacity comes from and how work is placed on it. |
| 03 | [Data](03-data/) | 10 | Storage, pipelines, databases and indexes — the data a system can use. |
| 04 | [Models & Training](04-models-training/) | 11 | Turning data and compute into trained model weights. |
| 05 | [Inference & Serving](05-inference-serving/) | 8 | Turning model weights into a reliable API. |
| 06 | [Agent Runtime](06-agent-runtime/) | 9 | The first layer where an agent exists: a loop that calls a model, observes and decides. |
| 07 | [Memory, Context & Retrieval](07-memory-context-retrieval/) | 8 | Giving the loop relevant state across steps and sessions. |
| 08 | [Tools & Connectors](08-tools-connectors/) | 8 | Letting the loop act on systems outside itself. |
| 09 | [Protocols & Interoperability](09-protocols/) | 7 | Contracts that let agents, tools and interfaces work together. |
| 10 | [Perception & Interaction](10-perception-interaction/) | 9 | The senses and hands: voice, vision, browser, computer-use, robots. |
| 11 | [Development](11-development/) | 8 | Agents that write, review, migrate and ship software. |
| 12 | [Human–Agent Experience](12-human-agent-experience/) | 8 | How people supervise, interrupt, trust and hand work to agents. |
| 13 | [Agent Applications](13-applications/) | 15 | End-user products that package the lower layers. |
| 14 | [Distribution & Commerce](14-distribution-commerce/) | 9 | How agent products reach users, get priced and get paid. |

**Total: 127 categories.**

## Other files

- [`00-dependencies.md`](00-dependencies.md) — the actual branches and siblings
- [`matrix.md`](matrix.md) — all categories in one table
- [`90-cross-cutting/`](90-cross-cutting/) — security, evaluation and cost; apply to every layer
- [`91-gaps/`](91-gaps/) — what is still underbuilt
- [`95-products.md`](95-products.md) — products mapped to the layers they touch
- [`99-glossary.md`](99-glossary.md) — terms in order of first appearance

## Scope

This is an industry map, not a company roadmap and not a product catalogue. It contains categories and representative examples, not every vendor.
