# Issue #384: operate local apps

One 1600x1000 slide (rendered at 2x) for [DigitalMate issue #384](https://github.com/openJiuwen-ai/DigitalMate/issues/384).
The series rule holds: **DigitalMate on the left, the new material on the right.**

## The picture

- **Left — DigitalMate and the issue.** The title is **“Issue #384: operate local apps.”** The
  one-liner is the actual request: users ask for “AI takeout” in Meituan; today DigitalMate can open
  the app, but cannot order inside it. The phone shows the honest fallback: it prepares the usual
  meal and opens Meituan, but does not claim the order was placed.
- **Right — what #384 asks for.** The three stages from the issue:
  1. **System intents & deep links** — open the app or jump to the right screen; no new permission
     model.
  2. **Official service APIs** — integrate takeout/travel providers through their open APIs, not
     simulated taps.
  3. **On-device GUI automation** — accessibility or an on-device agent operates the app screen,
     with a separate compliance and stability review.
- **Also in #384:** a visible capability list in Discover/Settings, and a useful fallback when a
  task cannot run.
- **Status line:** intents, OAuth APIs and accessibility are shipped in HOPA; app functions need app
  support. Proposed for DigitalMate.

The source issue also lists a capability list and fallback behaviour; those are the two items in the
bottom band, separate from the three stages.

## Sources

| Source | What was used |
|---|---|
| [DigitalMate issue #384](https://github.com/openJiuwen-ai/DigitalMate/issues/384) | The title, the “AI takeout” request, the three stages, the capability list and the fallback idea |
| `hopa/docs/project/plan/android/cross-app-features.md` | The real implementation status: accessibility, intents, app functions, OAuth API, web fallback |
| `hopa/docs/media/digitalmate-turn-loop.svg` | The turn-loop diagram kept as a reference (`turn-loop.svg`), not the main image |
| `hopa/docs/media/hopa-task-lifecycle-map.png` | Recipe replay, the adaptive loop, receipts and recipe candidates |

`four-paths.png` remains the linear channel view; `turn-loop.svg` remains the circle, unchanged
except for a transparent background.

## Important nuance

The issue’s own review points out that DigitalMate already has atomic-service control, deep links and
Didi/Luckin API ordering. The gap is **native food-delivery apps such as Meituan** and a visible
capability list. The slide says “can open the app, but cannot order inside it” about Meituan, not
about every third-party app.

The DM screen is a re-creation, not a device capture; the Meituan flow is illustrative. The “not
ordered yet / open Meituan” wording is deliberate: it matches the issue instead of showing a
successful order that does not exist.

## Rebuild

Render `external-apps.html` at 1600x1000 with `deviceScaleFactor: 2` using Playwright. The phone is
`dm-meituan-chat.png`, rendered from `dm-meituan-chat.html` at 430x932, 2x.
