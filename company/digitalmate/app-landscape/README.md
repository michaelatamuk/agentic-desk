# Three apps, three jobs

One slide: the product on the left, the two servants stacked on the right.

| App | Role | Screenshot |
|---|---|---|
| **DigitalMate** | Product: the native HarmonyOS app and the source of truth for shipped behaviour | `harmony.png` — chat screen with BeeBou (`docs/verification/records/pr686-*`) |
| **DigitalMate Web** | Parity clone for web + Android; tracks DigitalMate feature-for-feature | `web.png` — Home with BeeBou, local build |
| **HOPA Android** | Sandbox: phone assistant with its own on-device agent loop and app control | `hopa.png` — fresh device capture (2026-12-07) |

Arrows: **DigitalMate Web → DigitalMate** = feature parity; **HOPA Android → DigitalMate** = approved experiments.

## Files

- `three-apps.png` — 1600×1000 at 2× (3200×2000)
- `three-apps.html` — source layout; render with a 1600×1000 viewport at deviceScaleFactor 2
- `harmony.png`, `web.png`, `hopa.png` — screenshots used in the cards

The native screenshot is the Space tab (no BeeBou). The current Home with BeeBou is not captured in the repo and no HarmonyOS device was connected; swap it in when a capture exists.

