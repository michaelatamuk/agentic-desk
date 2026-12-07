# How DigitalMate operates other apps

One 1600x1000 slide (rendered at 2x) built around the original turn-loop circle from
`hopa/docs/media/digitalmate-turn-loop.svg`, plus a worked Meituan example on the right.

## The picture

- **Center: the turn loop.** A prompt enters; DigitalMate answers four questions in order:
  1. **Which app?** — user-named app, this task before, similar tasks, model.
  2. **Who decides?** — saved recipe, anchors/TRC, exact phrase, local or cloud model.
  3. **What to run?** — Service API, App Function, Intent, App UI, app website, final answer.
  4. **How to run?** — no screen (API/function), screen (intent/UI), browser, or answer.
  Then the final answer returns and the next turn begins.
- **Right: one worked example.** “Order my usual lunch from Meituan.” Meituan has no API or app
  function here, so the loop falls back to **App UI / Accessibility**: open the app, tap the menu,
  build the cart. The final answer stops before payment.
- **Payment gate:** checkout always asks the person; the loop never crosses it.
- **After the run:** a receipt records what happened; a saved recipe makes the next lunch run skip
  the model.
- **Footer:** HOPA has service APIs, intents and accessibility shipped; app functions need app
  support. The slide is marked as proposed for DigitalMate.

`four-paths.png` (and `four-paths.html`) is the companion linear view of the same four channels, for
reviewers who want the table rather than the circle.

## Sources

| Source | What was used |
|---|---|
| [DigitalMate issue #384](https://github.com/openJiuwen-ai/DigitalMate/issues/384) | The “operate local apps / AI takeout” request and the phased design |
| `hopa/docs/media/digitalmate-turn-loop.svg` | The circle: which app, who decides, what to run, how to run |
| `hopa/docs/project/plan/android/cross-app-features.md` | The real channel status: accessibility, intents, app functions, OAuth API, web fallback |
| `hopa/docs/media/hopa-task-lifecycle-map.png` | Recipe replay, adaptive observe/plan/act loop, receipts and recipe candidates |

The embedded `turn-loop.svg` is the source SVG with the background removed and the **App UI** row
highlighted; the rest of the circle is unchanged.

## Status note

The footer is deliberate: the four channels exist in HOPA’s code, but app functions are helper-only
today. DigitalMate already has atomic-service control, deep links and Didi/Luckin API ordering
according to the issue review; the real gaps are native food-delivery apps and a user-visible
capability list. The Meituan flow is illustrative, not a shipping claim.

## Rebuild

Render `external-apps.html` at 1600x1000 with `deviceScaleFactor: 2` using Playwright. The circle is
loaded from `turn-loop.svg`; the worked example is HTML.
