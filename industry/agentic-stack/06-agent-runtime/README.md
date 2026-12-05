# 06 — Agent Runtime

**Layer 6 of 14.** [← Previous layer](../05-inference-serving/) · [Next layer →](../07-memory-context-retrieval/)

## What this layer is

An agent is a loop, not a model. This layer introduces the loop: it sends the current state to a model, reads the result, decides the next step and repeats. It also provides the state, retries, sandbox and operations that let a multi-step run survive failure.

## Categories

| Category | Examples |
|---|---|
| Agent SDKs & frameworks | LangGraph · CrewAI · AutoGen · OpenAI Agents SDK · PydanticAI |
| Durable execution | Temporal · Restate · Inngest · DBOS |
| Queues & state | Kafka · Redis · checkpoints · resume · idempotency |
| Multi-agent topologies | supervisor · swarm · handoff · shared state · conflict resolution |
| Sandboxes | E2B · Daytona · Firecracker · gVisor |
| Hosting | serverless agents · workers · per-tenant isolation |
| AgentOps & lifecycle | CI/CD · versioning · canary · rollback · SLOs |
| Feature flags & secrets | experiments · credentials · Vault |
| Agent registry | discovery · ownership · versions · catalog |

## What it depends on

Layer 5 — model API. It runs on layers 1–2.

## What it produces

Running agent loop.

## Visual

![Agent Runtime](layer.svg)
