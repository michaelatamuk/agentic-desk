# Issue #384: operate local apps

Two 1600x1000 slides (rendered at 2x). Both follow the series rule: **DigitalMate on the left, the new
material on the right.**

| File | What it is |
|---|---|
| `issue-384.png` | **The issue.** Left: DigitalMate + the #384 title/one-liner + the honest fallback. Right: the GitHub issue screenshot, then the three stages #384 asks for. |
| `solution-384.png` | **The solution.** Left: the target prompt — one request that needs two apps. Right: the general app-operating loop and how it covers all three #384 mechanisms. |

## The issue picture

- **Title:** “Issue #384: operate local apps.”
- **One-liner:** users ask for “AI takeout” in Meituan; today DigitalMate can open the app, but cannot
  order inside it.
- **Right, top:** the actual GitHub issue header (title, **Open**, author) in a browser frame.
- **Right, below:** “What #384 asks for” and the three stages:
  1. system intents & deep links;
  2. official service APIs;
  3. on-device GUI automation, with a separate compliance/stability review.
- No “also in #384” or status band: this picture is the issue itself.

## The solution picture

This is **not** a Meituan picture. It is the general loop for operating one or more apps.

- **Title:** “Solution: the app-operating loop.”
- **Left:** a general prompt — “Book a table for two tonight, and add it to my calendar.” The plan
  shows two app actions: restaurant booking, then calendar entry. It is a **plan**, not a completed
  order; the card says “Plan ready / Run in HOPA.”
- **Right:** the turn loop, step by step. One prompt becomes a series of steps; each step chooses an
  app, a decision and a mechanism, does its part, then leads to the next. The number of steps is fixed
  when a recipe or an API defines them, and discovered step by step for a new task — until everything
  is done. The middle of the loop covers all three #384 mechanisms: intent, official API or app
  function, and the app’s own UI.
- **Status:** “Algorithm in the HOPA Android app today · next: DigitalMate, after approval.” The slide does not claim
  DigitalMate ships it.

## Chinese line in the issue screen

The issue phone (`dm-meituan-chat.png`) is Chinese; the solution phone is English.

| Chinese | English |
|---|---|
| 帮我用美团点一份常点的午餐。 | “Help me order my usual lunch from Meituan.” |
| 我现在还不能直接在美团里下单。 | “I can’t place the order directly inside Meituan yet.” |
| 我可以先把你常点的套餐列好，再打开美团。 | “I can put your usual meal together first, then open Meituan.” |
| 美团 · 常点套餐 | “Meituan · Usual set meal” |
| 3 件商品 · ¥48 · 尚未下单 | “3 items · ¥48 · Not ordered yet” |
| 需要你确认 / 打开美团 | “Needs your confirmation” / “Open Meituan” |

Both screens use 输入消息… (“Type a message…”), 对话 / 发现 (“Chat” / “Discover”) and
今天 12:36 (“Today, 12:36”).

## Sources

| Source | What was used |
|---|---|
| [DigitalMate issue #384](https://github.com/openJiuwen-ai/DigitalMate/issues/384) | Title, the takeout request, the three stages, capability list, fallback |
| `github-issue-384-top.png` | Cropped GitHub issue header (title, Open, author) |
| `hopa/docs/project/plan/android/cross-app-features.md` | Real channel status: accessibility, intents, app functions, OAuth API, web fallback |
| `hopa/docs/media/digitalmate-turn-loop.svg` | The turn loop (`turn-loop.svg`), unchanged except a transparent background |
| `hopa/docs/media/hopa-task-lifecycle-map.png` | Recipe replay, adaptive loop, receipts and recipe candidates |

`four-paths.png` is the linear channel view for reviewers who prefer a table.

## Important nuance

The issue review says DigitalMate already has atomic-service control, deep links and Didi/Luckin API
ordering. The gap is **native food-delivery apps such as Meituan** and a visible capability list. The
issue picture says “can open the app, but cannot order inside it” about Meituan, not about every
third-party app.

The general loop is the work in HOPA. DigitalMate is the next step after approval; the solution slide
shows the target, not a shipping claim. The DM screens are re-creations; the two-app plan is
illustrative.

## Rebuild

Render both `issue-384.html` and `solution-384.html` at 1600x1000 with `deviceScaleFactor: 2`. The
phones are rendered from `dm-meituan-chat.html` and `dm-apps-plan.html` at 430x932, 2x.

