# DigitalMate's TRC: the ranker and the rules

One 1600x1000 landscape (rendered at 2x). DigitalMate on the left; the TRC controller and the two live
runs on the right. **Not added to the PowerPoint yet.**

Built from the 14:45 narrated deck `VID-20261207-WA0028.mp4` - "Teaching an agent to finish the job -
a visual, step-by-step guide to a guarded phone controller" (23 slides). This is the design the deck
calls the TRC Tree-Based model.

## What the video says

- **Two kinds of parts.** *The ranker* is the learned model: reads the goal, the screen and the
  options, then orders them - a guess, at its best a good one. *The rules* are deterministic: plan,
  fixed checks, same input → same answer; limited, but they fail closed.
- **One loop, six stages, at every step:** Look → Rank → Guard → Steer → Prove → Finish.
  Look turns the screen into a list; Rank orders the candidate taps; Guard blocks taps the task must
  never touch; Steer keeps to a small landmark table; Prove wants two independent evidences; Finish
  stops once the goal is proven.
- **Two live runs, both 1/1, task "turn Wi-Fi off" (AndroidWorld).** Run 1 reached the goal at step 4
  and kept going - back, forward, back, a repeated action - 7 actions. Root cause: nothing made
  finishing the best-scoring move. The fix: promote Finish once the goal is proved. Run 2 finished in
  4 actions. 89/89 offline checks passed before run 2.
- **Timing:** about 21.3 s per action cycle, 92.5 s per run, 127.8 s verification; episode latency was
  not measured.
- **What it does not show:** one task, one device image, two episodes; the guard or harness is not
  proven universal; nothing about other goals.
- **The scorer underneath:** a shared-prefix attention patch on llama.cpp b2534, the project's
  epoch-2 checkpoint converted to an F32 GGUF, checked against PyTorch (198,200 top-1 agreement) and
  matched on all 17 live steps.

## The picture

- **Left - DigitalMate:** a normal DigitalMate chat.
- **Top right - the loop:** the six stages as a row, then the two parts (ranker vs rules), then the
  Prove example (screen says OFF, phone says `wifi_on = 0` → the goal holds).
- **Bottom right - the two runs:** Run 1 (7 actions, would not stop) and Run 2 (4 actions, clean
  finish), with the fix and the checks/timing in the footer.

## Sources

| Source | Use |
|---|---|
| `VID-20261207-WA0028.mp4`, 23 slides | The six stages, the ranker/rules split, both runs, the fix, timing, offline checks, the scorer |
| Frames at 20 s | Text and structure of each slide |

## Caveats

- This is a recreation of the video's slides, not a screenshot of the app.
- The run numbers, timings and check counts are exactly the video's.
- The video never says "TRC" or "tree"; it says "the ranker" and "the rules". The name is ours.

## Rebuild

Render `trc.html` at 1600x1000 with `deviceScaleFactor: 2`.
