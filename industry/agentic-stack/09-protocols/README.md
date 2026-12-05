# 09 — Protocols & Interoperability

**Layer 9 of 14.** [← Previous layer](../08-tools-connectors/) · [Next layer →](../10-perception-interaction/)

## What this layer is

Once there are agents and tools, they need contracts. This layer standardises how a tool is described and called, how one agent hands work to another, and how an agent streams state to a user-facing surface. It is glue, not a capability by itself.

## Categories

| Category | Examples |
|---|---|
| MCP | tools · resources · prompts · servers · registries |
| A2A | agent cards · task handoff · discovery |
| ACP | sessions · delegation · agent communication |
| AG-UI | agent-to-UI events · streaming · client tools |
| Tool schemas | OpenAPI · JSON Schema · function calling |
| Agent discovery | registries · directories · reputation |
| Identity & credentials | agent IDs · verifiable credentials · trust |

## How it relates to lower layers

Read after layers 6 and 8. Protocols standardise what agents and tools expose; they do not depend on one implementation.

## What it produces

Interoperable contracts.

## Visual

![Protocols & Interoperability](layer.svg)
