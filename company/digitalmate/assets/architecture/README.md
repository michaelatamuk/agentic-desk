# DigitalMate architecture diagrams

Exported from `docs/assets/v31-server-migration/2026-11-11-architecture-and-ai-development.en.pptx`
(16 slides, English). The full contact sheet is `diagram-index.png`.

| File | Source slide | What it shows |
|---|---|---|
| `01-target-architecture.png` | s3 | v3.1 target architecture and component ownership: Server Runtime, Mobile Gateway, Agent Service, Session Store, Model and Plugin Gateways |
| `02-migration-map.png` | s4 | Old module responsibilities split and merged by owner, with the old code source and the target owner |
| `03-message-flow.png` | s7 | A message is admitted durably first, then executed; M, S and R |
| `04-session-continue.png` | s8 | Continuing a session: live, offloaded and archived recovery material |
| `05-run-end.png` | s9 | Tool results, Stop and the terminal state link to the original Run |
| `06-version-binding.png` | s6 | Version chosen at startup; binding saved when a session is admitted |
| `diagram-index.png` | all 16 | Contact sheet of the source deck |

The Chinese detail deck (`2026-11-19-digitalmate-architecture-ci-refactor.pptx`) and the three Chinese
ER diagrams under `docs/assets/feature-design/` remain available as reference, but the English slides
above are the ones the product deck uses.
