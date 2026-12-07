# DigitalMate: how it does a job in another app

One 1600x1000 landscape (rendered at 2x). DigitalMate on the left; what it does at every tap and two
real tries on the right. **Not added to the PowerPoint yet.**

Built from the 14:45 narrated deck `VID-20261207-WA0028.mp4` - the guarded phone controller (the
design we call the TRC Tree-Based model). The words in the picture are deliberately plain.

## The picture, in plain words

- **Left - DigitalMate:** the assistant.
- **Top right - six steps, at every tap:**
  1. **Look** - see the screen.
  2. **Guess** - a small AI model picks the best next tap.
  3. **Block** - rules stop taps that could break the phone.
  4. **Follow** - stay on the known path, only the next expected place.
  5. **Check** - two sources must agree: the screen says the job is done, and so does the phone.
  6. **Stop** - end the job.
- **The two parts:** the **guesser** (a small AI model - good at the usual next move, but still a
  guess) and the **rules** (fixed code - block, follow, check, stop; every guess must pass them).
- **Bottom right - two tries at one job, "turn Wi-Fi off":** try 1 did the job at tap 4 but kept
  going - back, forward, back, 7 taps - because nothing made stopping the best choice. The fix: once
  the job is checked, make Stop the first choice. Try 2 does it in 4 taps and stops.
- **Foot:** 89 automatic checks passed before try 2; about 21 seconds per tap.

## What it maps to in HOPA today

| In the picture | In the code |
|---|---|
| The guesser | `TreeRankerDecisionPolicy` + `ActionScorer` (an on-device cross-encoder) |
| Block | risky-label filter, confidence and margin thresholds, `EdgeGuard` |
| Follow | the guarded graph rung (`ChainDecisionPolicy`, `HandGraphDecisionPolicy`) |
| Check | verification before the turn can end (screen + device state) |
| Stop | the turn ends only when the result is proven |

The video is a lab demo of this design on AndroidWorld; the app ships the same pieces under those
names.

## Sources

| Source | Use |
|---|---|
| `VID-20261207-WA0028.mp4`, 23 slides | The six steps, the guesser/rules split, both tries, the fix, timings |
| Frames at 20 s | Text and structure of each slide |
| HOPA `core/agent` | `TreeRankerDecisionPolicy`, `ActionScorer`, `EdgeGuard`, the chain, the turn runner |

## Caveats

- This is a recreation of the video's slides, not a screenshot of the app.
- The numbers (7 vs 4 taps, 89 checks, ~21 s per tap) are exactly the video's.
- The video never says "TRC" or "tree"; it says "the ranker" and "the rules". The plain words here
  are ours.

## Rebuild

Render `trc.html` at 1600x1000 with `deviceScaleFactor: 2`.
