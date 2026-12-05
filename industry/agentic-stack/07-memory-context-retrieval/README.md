# 07 — Memory, Context & Retrieval

**Layer 7 of 14.** [← Previous layer](../06-agent-runtime/) · [Next layer →](../08-tools-connectors/)

## What this layer is

The loop needs to remember and find things. This layer stores memories, retrieves relevant data, assembles the context window and compresses history. It is not the model and not the loop; it decides what the loop sees next.

## Categories

| Category | Examples |
|---|---|
| Memory stores | Mem0 · Letta · Zep · LangMem |
| Context assembly | budgets · ordering · prompt structure · truncation |
| Retrieval | hybrid search · embeddings · rerankers · citations |
| GraphRAG | knowledge graphs · entity links · multi-hop |
| Compression | summaries · hierarchy · rolling window · 200k tokens |
| Forgetting | retention · deletion · suppression · explainable forgetting |
| Privacy & consent | user control · memory ACLs · consent · retention |
| Memory evals | recall · precision · staleness · contamination |

## What it depends on

Layer 6 for memory; layers 3 and 5 for retrieval. Two sibling capabilities in one layer.

## What it produces

Relevant context for each step.

## Visual

![Memory, Context & Retrieval](layer.svg)
