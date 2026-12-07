# Three apps, three jobs

One-slide explanation of the three apps and how work moves between them:

| App | Role | Screenshot |
|---|---|---|
| **HOPA** | Sandbox: a small phone assistant with its own on-device agent loop and app control. Risky ideas are tried here first | `hopa.png` (cropped from `company/hopa/assets/hopa-phone-and-laptop.png`) |
| **DigitalMate** | Product: the native HarmonyOS app and the source of truth for shipped behaviour | `harmony.png` (Space screen, `demo_1208`) |
| **DigitalMate Web** | Parity clone for web + Android, built when we had no HarmonyOS phones; tracks DM Harmony feature-for-feature | `web.png` (local build with one Space item) |

Arrows: **HOPA → DigitalMate** = approved experiments; **DigitalMate ↔ DigitalMate Web** = feature parity.

## Files

- `three-apps.png` — 1600×1000 at 2× (3200×2000)
- `three-apps.html` — source layout; render with a 1600×1000 viewport at deviceScaleFactor 2
- `harmony.png`, `web.png`, `hopa.png` — the screenshots used in the cards

The Harmony screenshot is the Space screen from `demo_1208`, not a mainline release; swap it for a current product screen if the slide is used externally.
