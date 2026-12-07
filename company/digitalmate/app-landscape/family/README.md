# DigitalMate for the family

One 1600x1000 slide (rendered at 2x), following the series rule: **DigitalMate on the left, the new
surface on the right.**

## The picture

- **Left - DigitalMate HarmonyOS:** the Family tab as a real-looking teaser. It shows the tab, the
  preview and a few soft rows, but not the full board; the explained version is on the right.
- **Right - DigitalMate Web / Family tab / Homemind:** the actual Family board, with Mom's day.
- **Callouts:**
  1. **One shared family board** - every member has their own view of the same board.
  2. **Task assignment and escalation** - assign, confirm, and notify the other parent if no one answers.
  3. **Shopping lists and parents-only items** - one list per store; some items stay between parents.
  4. **Replanning the day** - one message replans the day; real actions wait for a parent's tap.
- **School groups:** sign-ups are read and claimed within parent-set limits.
- **Status:** **In DigitalMate Web today / next: DigitalMate Harmony.**

## What the feature does

Homemind is a family board in a new **Family** tab of DigitalMate Web. Each member has a personal view
of one shared family board. It collects what is happening at home, decides who needs to know what and
when, and acts under rules the family set.

The five demo scenes in the video are:

1. **Shared shopping lists** - one list per store; anyone adds, one person shops; everyone sees what is
   left.
2. **Parents-only items** - some things stay between parents, like a birthday gift for Maya.
3. **Handoffs and escalation** - Mom assigns pickup to Dad; he sees it live; no answer escalates to Mom;
   one tap clears the reminders on every phone.
4. **A day gone wrong** - "Noa is sick" replans the day, asks who is free, and prepares the messages and
   changes; real actions need a parent's tap.
5. **School groups and limits** - a Chinese sign-up list is read and claimed within the limits the
   parents set; a saved reason changes the suggestion, and only a parent can change it.

## Sources

| Source | What was used |
|---|---|
| `family-screen.png` | Scene 1 capture from the branch at 390 px, Mom, English; demo panel, demo clock and A2UI kicker hidden for the presentation. Real Web UI. |
| `image (5).png` | The earlier supplied Family screenshot; kept for reference, not used in the final crop. |
| `family-teaser.png` | Teaser mock of the HarmonyOS Family tab used on the left. |
| `homemind-demo-slower.mp4` | The five-scene demo: shopping, parents-only, handoffs, day changes, school group. |
| ChayaLevi/digitalmate-web, branch `feat/family-fixtures` | The implementation, the Scene 1 preset and the 390 px capture. |
| `specs/004-homemind-a2ui/spec.md` and `docs/PLAN.md` | The product goal, the five stories, the parent-only and parent-tap rules. |

## Status and caveats

- The feature is **in DigitalMate Web today**; the HarmonyOS product is the next step. The slide does
  not claim Harmony ships it.
- The right screenshot is real Web UI at 390 px from ChayaLevi/digitalmate-web `feat/family-fixtures`.
  It is **Scene 1** ("Prepare Scene 1"), Mom, English. The demo panel, demo clock/tag and the A2UI-ready
  kicker were hidden with CSS for the presentation; the board data is real.
- The left phone is a teaser mock of the HarmonyOS Family tab, not a live capture.
- "Parents only" is enforced before any surface or model context; buying, ordering or sending outside
  the family needs a parent's tap.

## Rebuild

Render `family.html` at 1600x1000 with `deviceScaleFactor: 2` using Playwright. Assets:
`family-teaser.png` (left) and `family-screen.png` (right).
