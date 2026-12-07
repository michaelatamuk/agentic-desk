# Operating external apps

One 1600x1000 diagram (rendered at 2x) that turns the four-channel model from
`digitalmate-turn-loop.png` into a readable page: a prompt, the app/task decision, the four ways to
act, and the approval/receipt loop.

## What it shows

- **Prompt:** “Order my usual lunch from Meituan.”
- **Routing:** which app (installed, named), which task (saved cart), who decides
  (recipe → anchors → model).
- **Four channels, preferred to fallback:**
  1. **Service API** — official endpoint + scoped token; no screen.
  2. **App Function** — the app declares the action; JSON in, structured result out.
  3. **Intent** — one OS request; opens the right screen; no result back.
  4. **GUI / Accessibility** — reads the screen, taps, types, scrolls; the universal fallback.
- **Used here:** Meituan has no API or app function in this example, so the GUI path is the one that
  finishes the cart.
- **Stop before payment:** the final answer says the cart is ready and asks the person to approve.
- **Loop:** approve → execute → verify → receipt → saved recipe → the next turn is faster.

## Sources

| Source | What was used |
|---|---|
| [DigitalMate issue #384](https://github.com/openJiuwen-ai/DigitalMate/issues/384) | The “operate local apps / AI takeout” request and the phased design |
| `hopa/docs/media/digitalmate-turn-loop.png` | The original circle: which app, who decides, what to run, how to run |
| `hopa/docs/project/plan/android/cross-app-features.md` | The real channel status: accessibility, intents, app functions, OAuth API, web fallback |
| `hopa/docs/media/hopa-task-lifecycle-map.png` | Recipe replay, adaptive observe/plan/act loop, receipts and recipe candidates |
| `hopa/apps/android/feature/car` | Not used here; listed only because the same approval/handoff rules apply |

## Status note

The footer says **“HOPA today: service APIs, intents and accessibility shipped; app functions need app
support. Proposed for DigitalMate.”** That is deliberate:

- The four channels exist in HOPA’s code; app functions are helper-only today.
- DigitalMate already has atomic-service control, deep links and Didi/Luckin API ordering according to
  the issue review; the real gaps are native food-delivery apps and a user-visible capability list.
- The image is a proposal, not a claim that the Meituan flow ships today.

## Caveats

- The Meituan flow is illustrative. The payment step always asks; the image stops there.
- “Service API” and “App Function” examples are real patterns, not a statement that every provider
  offers them.
- The diagram is a static rendering; no app screenshots were fabricated.

## Rebuild

Render `external-apps.html` at 1600x1000 with `deviceScaleFactor: 2` using Playwright.
