# DigitalMate records every step of the loop

One 1600x1000 landscape (rendered at 2x). DigitalMate on the left; the Run history card with its
decision trail open on the right. **Not added to the PowerPoint yet.**

## What PR #290 actually is

- **#289 (merged)** is the feature: `feat(history): show why each turn took each decision`. Every
  chat turn notes its decisions on the phone, and each Run history card gets a collapsible
  **Decisions taken (n)** section.
- **#290 (open)** is **tests only**: it pins approval, rewrite, layer, guard and turn-source entries
  in `AgentLoopTrailTest` and `TurnRunnerTest`. It changes no production file. The picture is about
  the feature #289 ships, which #290 makes safe to keep.

An entry keeps four things: **step · point · who**, the **chosen** step, the **why**, and
**Passed over** (the alternatives). The eight points are Plan, Answered by, Proposed, Decision layer,
Adjusted, Safety rule, Approval and Ended.

## The picture

- **Left - DigitalMate:** a normal DigitalMate chat, with the line "why did you do that?".
- **Right - the real card:** a device capture of Run history with one run open and
  `Decisions taken (6)`: the goal, `your screen · 4 steps · 53310 tokens`, then the entries -
  Answered by (model), Proposed (`ui.launch Google Maps`), Proposed (`ui.tap e29`), and the rest,
  each with its "Passed over" alternatives.
- **Beside it:** what each entry keeps, and the eight points as chips.
- **Foot:** on the phone, capped at 5,000 entries, a failed write never fails the turn.

## Sources

| Source | Use |
|---|---|
| PR #289 | The feature, the `Decisions taken (n)` section, the device-check example |
| PR #290 | Test coverage only (approval, rewrite, layer, guard, turn source) |
| `DecisionsTaken.kt` | Layout: point label, chosen (warning for guards/declined), why, Passed over |
| `HistoryScreen.kt`, `HopaPalettes.kt` | The card and the light palette |
| `DecisionEntry.kt`, `DecisionPoint.kt` | The eight points and the entry fields |

## Caveats

- The card is a real device capture (7 Dec 2026, 21:33). The goal text and the token count are the
  user's own; the screenshot is used as taken.

## Rebuild

Render `decision-trail.html` at 1600x1000 with `deviceScaleFactor: 2`.
