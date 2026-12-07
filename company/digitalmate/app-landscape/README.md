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

`external-apps/issue-384.png` is issue #384: the Meituan prompt on the left, the three stages the
issue asks for on the right, and a cropped GitHub screenshot at the top. `external-apps/solution-384.png`
is the general companion: a two-app plan on the left and the app-operating loop on the right. The
algo is in HOPA today; DigitalMate is the next step after approval. See
`external-apps/README.md` for sources and status.







## Floating button

`floating-button/floating.png` is the next surface after the phone: the target DigitalMate surface
on the left (faded app, BeeBou and the fan), and the real HOPA implementation on the right — the
fan, the Guide me card and the result card. Implemented in the HOPA Android app today;
DigitalMate next after approval. See `floating-button/README.md`.


## Family

`family/family.png` is the Family tab / Homemind board: a HarmonyOS Family-tab teaser on the left,
the real DigitalMate Web Family tab on the right. It is in DigitalMate Web today; DigitalMate
Harmony is next. See `family/README.md`.


## Voice shortcut

`voice-shortcut/voice-shortcut.png` compares Grok Bot on Android (reference, top) with HOPA's
'Ask by voice' launcher shortcut (now, bottom). On Android Grok keeps voice inside the app - open a
chat, tap the mic in the composer, or share into the app; HOPA opens the chat already listening after
a long-press on the icon. The Android answer to a hardware button, not a copy of the iPhone Action
Button. Now slide 6 in the deck. See `voice-shortcut/README.md`.


## Watch

`watch/watch.png` compares Meta's Muse watch apps (reference, top) with HOPA's new Wear OS app
(now, bottom). Muse puts the character on Apple Watch and Wear OS with call, chat and mic; HOPA takes
the ask by voice on the wrist, shows the run state in a halo around the mascot, and keeps the agent
and the approvals on the phone. The HOPA tiles are real photos of the watch on the wrist. Now slide 7
in the deck. See `watch/README.md`.


## Decision trail

`decision-trail/decision-trail.png` shows the steps of the app-operating loop, kept under one Run
history card with **Decisions taken (5)** open: answered by, proposed, decision layer, approval,
ended - each with the chosen step, the why and what it passed over. The card is a real device capture. The feature is PR #289; PR #290
only pins it with tests. Now slide 11 in the deck. See `decision-trail/README.md`.


## How it does a job in another app

`trc/trc.png` shows, in plain words, what the assistant does at every tap when it works inside
another app: look, guess, block, follow, check, stop. The AI guesses the next tap; fixed rules block
dangerous taps, keep it on the path, check the job with two sources and stop it. Two real tries on
"turn Wi-Fi off": 7 taps that would not stop, then 4 after Stop became the first choice.
Now slide 13 in the deck. See `trc/README.md`.
