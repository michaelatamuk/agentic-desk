# Dependency Shape

The 14 layers are a reading order, not one strict chain. This page shows the actual dependencies and the places where layers are siblings or parallel.

```text
01 Compute
├─ 02 Infrastructure & Orchestration
└─ 03 Data                         (may use 02 at scale; local data does not)

02 + 03
└─ 04 Models & Training

04
└─ 05 Inference & Serving

05
└─ 06 Agent Runtime                (agents first exist here)

06 ─────────────→ 07 Memory
03 + 05 ────────→ 07 Retrieval
                    (two sibling capabilities in one layer)

06 ─────────────→ 08 Tools & Connectors

06 + 08 ────────→ 09 Protocols
                    (read after both; protocols standardise interfaces)

05 + 08 ────────→ 10 Perception & Interaction

06 + 07 + 08 ───→ 11 Development

06 ─────────────→ 12 Human–Agent Experience
                    (parallel to 11; read after 06)

01–12 ──────────→ 13 Agent Applications

13 ─────────────→ 14 Distribution & Commerce
```

## Branches and siblings

- **02 and 03 are siblings.** Both build on 01. A local database does not need cloud orchestration.
- **04 is a merge point.** Training needs the execution branch and the data branch.
- **07 contains two siblings.** Memory is state owned by the agent; retrieval is lookup over data using model embeddings.
- **08 and 09 are not a strict chain.** Tools can exist as raw APIs; protocols standardise how tools and agents expose themselves.
- **11 and 12 are parallel.** Development is one application; Human–Agent Experience is a control surface.
- **13 is the merge point for users.** It packages the lower layers into products.

## Why the folders still have a fixed order

A folder tree is linear. The order is chosen for reading, not to claim that every layer is built on the immediately previous one. Each page states its real dependencies.
