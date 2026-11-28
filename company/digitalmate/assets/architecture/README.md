# DigitalMate architecture diagrams

The source is `docs/assets/v31-server-migration/2026-11-11-architecture-and-ai-development.en.pptx`.
It has **16 slides**, not 16 diagrams. Only six are product architecture or flow pages; the rest are
status, migration method and AI-development rules.

All 16 are exported to `source/` as `s01.png` … `s16.png`. The six product pages are also copied to
this folder with descriptive names for the deck.

## The 16 source slides

| Slide | Title | Use |
|---|---|---|
| s01 | DigitalMate v3.1 — Architecture migration and AI development rules | Cover of the source deck; not used |
| s02 | The current default entry point uses the Bridge compatibility path | Context only; not used |
| s03 | v3.1 target architecture and component ownership | **Used** — `01-target-architecture.png` |
| s04 | Old module responsibilities are split and merged by owner | **Used** — `02-migration-map.png` |
| s05 | 15 original work packages have passed migration acceptance | Status table; not used |
| s06 | The version is chosen at startup; the binding is saved when a session is admitted | **Used** — `06-version-binding.png` |
| s07 | A message is admitted durably first, then executed | **Used** — `03-message-flow.png` |
| s08 | When continuing an existing session, the recovery material is chosen by state | **Used** — `04-session-continue.png` |
| s09 | Tool results, Stop and the terminal state all link to the original Run | **Used** — `05-run-end.png` |
| s10 | The switch goes from the public contract to the real entry point | Migration method; not used |
| s11 | The repository entry point for AI is AGENTS.md | AI rules; not used |
| s12 | Task instructions from developers to AI must state the boundaries clearly | AI rules; not used |
| s13 | architecture-conformance checks candidate changes against a trusted baseline | AI rules; not used |
| s14 | The feature design must state each component's changes and contracts clearly | AI rules; not used |
| s15 | Design example: adding a condition to a running task | AI rules; not used |
| s16 | Three boundary checks from design to merge | AI rules; not used |

## The six product diagrams

| File | Source | What it shows |
|---|---|---|
| `01-target-architecture.png` | s03 | Server Runtime, Mobile Gateway, Agent Service, Session Store, Model and Plugin Gateways |
| `02-migration-map.png` | s04 | Old module responsibilities split and merged by owner |
| `03-message-flow.png` | s07 | A message is admitted durably, then executed; M, S and R |
| `04-session-continue.png` | s08 | Live, offloaded and archived recovery material |
| `05-run-end.png` | s09 | Tool results, Stop and the terminal state link to the original Run |
| `06-version-binding.png` | s06 | Version chosen at startup; binding saved at session admission |
| `07-session-execution-er.png` | feature-design | Chinese source: session, input, run and result. **Redrawn in English** for the deck. |
| `08-memory-er.png` | feature-design | Chinese source: local and global memory. **Redrawn in English** for the deck. |

`diagram-index.png` is a contact sheet of all 16 slides.

The Chinese detail deck (`2026-11-19-digitalmate-architecture-ci-refactor.pptx`) and the three Chinese
ER diagrams under `docs/assets/feature-design/` remain reference material, but the English pages above
are the ones the product deck uses.
