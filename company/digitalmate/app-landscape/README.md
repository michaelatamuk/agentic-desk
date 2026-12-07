# Three apps, three jobs

One slide: the product on the left, the two servants stacked on the right, with a real screen for each.

| App | Role | Screenshot |
|---|---|---|
| **DigitalMate** | Product: the native HarmonyOS app and the source of truth for shipped behaviour | `harmony.png` — BeeBou screen from `docs/verification/records/` |
| **DigitalMate Web** | Parity clone for web + Android; tracks DigitalMate feature-for-feature | `web.png` — Home with BeeBou, local build |
| **HOPA Android** | Sandbox: phone assistant with its own on-device agent loop and app control; tests risky ideas first | `hopa.png` — cropped from `company/hopa/assets/hopa-phone-and-laptop.png` |

Arrows: **DigitalMate Web → DigitalMate** = feature parity; **HOPA Android → DigitalMate** = approved experiments.

## Files

- `three-apps.png` — 1600×1000 at 2× (3200×2000)
- `three-apps.html` — source layout; render with a 1600×1000 viewport at deviceScaleFactor 2
- `harmony.png`, `web.png`, `hopa.png` — screenshots used in the cards

The native screenshot shows the BeeBou surface (activity, reminders, artifacts) rather than the plain chat list; swap it for a current Home capture if one is available.
