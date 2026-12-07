# How DigitalMate operates other apps

One 1600x1000 slide (rendered at 2x), following the series rule: **DigitalMate on the left, the new
surface on the right.**

- **Left — DigitalMate:** the actual prompt and result. The person asks “帮我用美团点一份常点的午餐”;
  DigitalMate opens Meituan, builds the cart and stops at the payment gate. The phone shows the cart
  card and the approval button.
- **Right — the turn loop:** the whole algorithm from
  `hopa/docs/media/digitalmate-turn-loop.svg`: which app, who decides, what to run, how to run, final
  answer and the next turn. The **App UI** row is highlighted because Meituan is the example.
- **Footer:** proven in HOPA, proposed for DigitalMate.

`four-paths.png` (and `four-paths.html`) is the companion linear view of the four channels for
reviewers who want the table rather than the circle.

## Why this layout

The product stays in the same place across the series. New capabilities are added on the right:

- three apps → DigitalMate left, web clone and HOPA right;
- Spaces → DigitalMate Space left, Meta and HOPA Spaces right;
- the car → DigitalMate left, HOPA Drive right;
- external apps → DigitalMate prompt left, turn loop right.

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

The four channels exist in HOPA’s code; app functions are helper-only today. DigitalMate already has
atomic-service control, deep links and Didi/Luckin API ordering according to the issue review; the
real gaps are native food-delivery apps and a user-visible capability list. The Meituan flow is
illustrative, not a shipping claim.

## Rebuild

Render `external-apps.html` at 1600x1000 with `deviceScaleFactor: 2` using Playwright. The circle is
loaded from `turn-loop.svg`; the phone screen is `dm-meituan-chat.png`, rendered from
`dm-meituan-chat.html` at 430x932, 2x.
