# Issue #384: operate local apps

Two 1600x1000 slides (rendered at 2x). Both follow the series rule: **DigitalMate on the left, the new
material on the right.**

| File | What it is |
|---|---|
| `issue-384.png` | **The issue.** Left: DigitalMate + the #384 title/one-liner + the honest Meituan fallback. Right: the GitHub issue screenshot on top, then the three stages #384 asks for underneath. |
| `solution-384.png` | **The solution.** Left: DigitalMate actually operates Meituan — cart ready, waiting for payment. Right: the turn loop with a short explanation of how this run worked. |

## The issue picture

- **Title:** “Issue #384: operate local apps.”
- **One-liner:** users ask for “AI takeout” in Meituan; today DigitalMate can open the app, but cannot
  order inside it.
- **Right:** the three stages from the issue:
  1. system intents & deep links;
  2. official service APIs;
  3. on-device GUI automation, with a separate compliance/stability review.
- **Top right:** a cropped GitHub screenshot — the issue title, the **Open** badge and the author.
  The browser bar shows `github.com/openJiuwen-ai/DigitalMate/issues/384`. Under it: the title and the
  three stage boxes.
- No “also in #384” or status band: this picture is the issue itself.

## The solution picture

- **Title:** “Solution: DigitalMate operates Meituan.”
- **Left:** the same prompt, completed: DigitalMate runs the Meituan UI, builds the cart and stops at
  the payment gate.
- **Right:** the turn loop, with the run explained: which app, who decides, what to run, where, and
  the next turn. The circle is unchanged except for a transparent background; there is no highlighted
  row.
- **Why App UI:** Meituan exposes no API or app function in this example, so the loop uses
  accessibility to drive the screen.

## Chinese lines and their English meaning

Issue screen (`dm-meituan-chat.png`):

| Chinese | English |
|---|---|
| 帮我用美团点一份常点的午餐。 | “Help me order my usual lunch from Meituan.” |
| 我现在还不能直接在美团里下单。 | “I can’t place the order directly inside Meituan yet.” |
| 我可以先把你常点的套餐列好，再打开美团。 | “I can put your usual meal together first, then open Meituan.” |
| 美团 · 常点套餐 | “Meituan · Usual set meal” |
| 3 件商品 · ¥48 · 尚未下单 | “3 items · ¥48 · Not ordered yet” |
| 需要你确认 / 打开美团 | “Needs your confirmation” / “Open Meituan” |

Solution screen (`dm-meituan-success.png`):

| Chinese | English |
|---|---|
| 好的。我会在美团里点好，到付款前停下。 | “Okay. I’ll place the order in Meituan and stop before payment.” |
| 美团 · 购物车已就绪 | “Meituan · Cart ready” |
| 常点套餐 · ¥48 · 3 件商品 | “Usual set meal · ¥48 · 3 items” |
| App UI · 已点好 | “App UI · Order prepared” |
| 去付款 | “Go to payment” |

Both screens also use 输入消息… (“Type a message…”), 对话 / 发现 (“Chat” / “Discover”) and
今天 12:36 (“Today, 12:36”).

## Sources

| Source | What was used |
|---|---|
| [DigitalMate issue #384](https://github.com/openJiuwen-ai/DigitalMate/issues/384) | Title, “AI takeout” request, three stages, capability list, fallback |
| `github-issue-384-top.png` | Cropped screenshot of the GitHub issue header (title, Open, author) |
| `hopa/docs/project/plan/android/cross-app-features.md` | Real channel status: accessibility, intents, app functions, OAuth API, web fallback |
| `hopa/docs/media/digitalmate-turn-loop.svg` | The turn loop used in the solution picture (`turn-loop.svg`), unchanged except a transparent background |
| `hopa/docs/media/hopa-task-lifecycle-map.png` | Recipe replay, adaptive loop, receipts and recipe candidates |

`four-paths.png` is the linear channel view for reviewers who prefer a table.

## Important nuance

The issue review says DigitalMate already has atomic-service control, deep links and Didi/Luckin API
ordering. The gap is **native food-delivery apps such as Meituan** and a visible capability list. The
slide says “can open the app, but cannot order inside it” about Meituan, not about every third-party
app.

The DM screens are re-creations, not device captures; the Meituan flow is illustrative. The issue
screen deliberately says “not ordered yet” instead of showing a successful order that does not exist
today.

## Rebuild

Render both `issue-384.html` and `solution-384.html` at 1600x1000 with `deviceScaleFactor: 2`. The
phones are rendered from `dm-meituan-chat.html` and `dm-meituan-success.html` at 430x932, 2x.

