# DigitalMate on the wrist

One 1600x1000 landscape (rendered at 2x). DigitalMate on the left; the watch surface shown as a
reference/implementation pair on the right. **Not added to the PowerPoint yet.**

## The picture

- **Left - DigitalMate:** a normal DigitalMate chat on HarmonyOS (the product screen, not the
  floating-button mock - the fan has nothing to do with the watch).
- **Top right - Muse · Watch (reference):** Meta's own press images of Muse on a round Wear OS watch
  and on an Apple Watch - the character with call, chat and mic buttons. Steps: type, dictate or
  start a voice call; a watch-face complication opens Muse; start a task, check progress, act on
  some approvals. The footer keeps Meta's own limit: the watch is a remote, the work runs on the
  phone or the cloud, and not every approval is confirmed.
- **Bottom right - HOPA · Watch (now):** two **real photos of the watch on the wrist** - the idle
  screen (`Ready when you are`, `Ask`) and the listening screen (a live waveform, `Listening...`,
  `Tap Cancel to stop`, `Cancel`). The photos were taken sideways; they are rotated 90 degrees and
  cropped square with the whole case inside and a margin on every side, so no part of the watch is
  cut by the tile.
- **Status:** shipped in HOPA's Wear OS module today; next is DigitalMate after approval.

## The feature

Four commits in HOPA:

- `f7028f71` - `feat(wear): add the watch app and the run link to the phone`. A Wear module with
  the same `applicationId` (so the Wear Data Layer pairs the installs), a status line and commands.
  The phone publishes the run state from `RunService`; approving still happens on the phone.
- `d113ddcf` - `feat(wear): give the watch screen its own look`. One compact page: stock time text,
  the mascot and wordmark, a status card, and a row of pills inside the circle.
- `1b523d15` - `feat(wear): a state halo, dictation on the wrist and a needs-you card`. The halo
  around the mascot *is* the agent state: calm when idle, a live waveform while listening, turning
  while working, amber when the phone needs the person, full when done. `Ask` starts dictation on
  the watch (`WatchSpeech`); the transcript is sent as `say|<text>` and the phone runs the agent.
- `04388263` - `fix(wear): keep the action row inside the circle`.

The wire is `/hopa/status` (`working|<startedAtMillis>|<line>` or `idle|0|<line>`) and
`/hopa/command` (`say`, `ask`, `stop`, `open`). The watch is still a remote: it captures the ask and
mirrors the run, but the agent and the approvals stay on the phone.

## Sources

| Source | Use |
|---|---|
| HOPA `f7028f71`, `d113ddcf`, `1b523d15`, `04388263` | Wear module, wire protocol, state halo, dictation |
| HOPA `WearMainActivity.kt`, `WearWire.kt`, `WatchSpeech.kt`, `strings.xml` (wear) | `Ready when you are`, `Listening...`, `Tap Cancel to stop`, `Cancel`, the five states |
| Real device photos (user, 7 Dec 2026) | `watch-real-idle.jpg`, `watch-real-listening.jpg` - idle and listening on the wrist |
| Meta press image (via Applemagazine / TechProlonged) | `muse-round.png`, `muse-square.png` - Muse on Wear OS and Apple Watch |
| Meta Muse watch coverage, 9-10 Nov 2026 | Capabilities, complication, the remote-control limit |

## Caveats

- The Muse watch images are Meta marketing material, cropped from the official press image. Reference
  only, not DigitalMate assets.
- The HOPA watch images are real photos of the device, rotated 90 degrees and cropped square; the
  screens are the working-tree build, not a tagged release.
- Meta has not confirmed every approval or payment flow from the watch; the slide says so.

## Rebuild

Render `watch.html` at 1600x1000 with `deviceScaleFactor: 2`. The HOPA tiles use the two cropped
photos; the Muse tiles use the two press-image crops.
