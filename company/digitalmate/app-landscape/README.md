# DigitalMate and 2 supporting apps

One slide: the product on the left, the two servants stacked on the right.

| App | Role | Screenshot |
|---|---|---|
| **DigitalMate** | Product: the native HarmonyOS app and the source of truth for shipped behaviour | `harmony.png` — Home/chat rendering from the current code (`harmony-home.html` + the app's real pet asset) |
| **DigitalMate Web** | Parity clone for web + Android; tracks DigitalMate feature-for-feature | `web.png` — Home with BeeBou, local build |
| **HOPA Android** | Sandbox: phone assistant with its own on-device agent loop and app control | `hopa.png` — fresh device capture (2026-12-07) |

Arrows: **DigitalMate Web → DigitalMate** = feature parity; **HOPA Android → DigitalMate** = approved experiments.

## Files

- `three-apps.png` — 1600×1000 at 2× (3200×2000)
- `three-apps.html` — source layout; render with a 1600×1000 viewport at deviceScaleFactor 2
- `harmony.png`, `web.png`, `hopa.png` — screenshots used in the cards

The native image is a re-creation from the current Home/chat code and the app's real pet asset, not a device capture: the installed build could not get past the mandatory mainland-phone binding, so no live Home screenshot was possible. The source is `harmony-home.html`.

## Spaces

`spaces/spaces-landscape.png` is the companion slide for the `demo_1208` Space story: the Chinese
DigitalMate Space list and generated app on the left, Meta Muse Spaces above HOPA Spaces on the
right. See `spaces/README.md` for sources and caveats.





## Drive

`drive/dm-in-the-car.png` is the next surface: DigitalMate on the phone, HOPA Drive on the Android
Auto dashboard. See `drive/README.md` for the capabilities and sources.


## External apps

`external-apps/external-apps.png` is issue #384: the Meituan prompt on the left, and the three
stages the issue asks for on the right — intents/deep links, official APIs, and GUI automation —
plus the capability list and fallback. `external-apps/external-apps-solution.png` is the companion:
DigitalMate actually operates Meituan on the left, with the turn loop and its explanation on the
right. See `external-apps/README.md` for sources and status.





