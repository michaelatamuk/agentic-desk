# DigitalMate on the wrist

One 1600x1000 landscape (rendered at 2x). DigitalMate on the left; the watch surface shown as a
reference/implementation pair on the right. **Not added to the PowerPoint yet.**

## The picture

- **Left - DigitalMate:** the same target mock used on the floating-button and voice slides (BeeBou
  and the fan over a messaging app).
- **Top right - Muse · Watch (reference):** Meta's own press images of Muse on a round Wear OS watch
  and on an Apple Watch - the character with call, chat and mic buttons. Steps: type, dictate or
  start a voice call; a watch-face complication opens Muse; start a task, check progress, act on
  some approvals. The footer keeps Meta's own limit: the watch is a remote, the work runs on the
  phone or the cloud, and not every approval is confirmed.
- **Bottom right - HOPA · Watch (now):** two Wear OS states recreated from the code - idle
  (`Phone is idle`, `Ask on phone` + `Open`) and working (`HOPA is working`, a live timer, `Stop` +
  `Open`), in HOPA's orange on a round dark screen.
- **Status:** shipped in HOPA's Wear OS module today; next is DigitalMate after approval.

## The feature

Two commits in HOPA:

- `f7028f71` - `feat(wear): add the watch app and the run link to the phone`. A Wear module with
  the same `applicationId` (so the Wear Data Layer pairs the installs), one status line and three
  commands. The phone publishes the run state from `RunService` and accepts `stop` / `ask` / `open`
  through a `WearableListenerService`. Approving still happens on the phone.
- `d113ddcf` - `feat(wear): give the watch screen its own look`. One compact page: stock time text,
  the mascot and wordmark, a status card that counts the run up from the phone's timestamp, and one
  row of pills - `Ask on phone` / `Stop` filled in HOPA orange, `Open` quiet. Everything inside the
  circle of a round screen. On open the watch asks the phone for the current status, because a
  message sent while the screen was off is never delivered.

The wire is `/hopa/status` (`working|<startedAtMillis>|<line>` or `idle|0|<line>`) and
`/hopa/command` (`ask`, `stop`, `open`). `ask` opens `hopa://voice` on the phone - the same voice
entry as the launcher shortcut.

## Sources

| Source | Use |
|---|---|
| HOPA `f7028f71`, `d113ddcf` | Wear module, status/command protocol, the watch screen |
| HOPA `WearMainActivity.kt`, `WearWire.kt`, `WearCommandService.kt` | Status card, timer, pills, ask/stop/open |
| HOPA `strings.xml` (wear) | `Waiting for the phone`, `Phone is idle`, `HOPA is working`, `Ask on phone`, `Stop`, `Open` |
| Meta press image (via Applemagazine / TechProlonged) | `muse-round.png`, `muse-square.png` - Muse on Wear OS and Apple Watch |
| Meta Muse watch coverage, 9-10 Nov 2026 | Capabilities, complication, the remote-control limit |

## Caveats

- The Muse watch images are Meta marketing material, cropped from the official press image. They are
  reference only, not DigitalMate assets.
- The HOPA watch screens are recreations from the Compose code, not device captures; the mascot is
  the real asset.
- Meta has not confirmed every approval or payment flow from the watch; the slide says so.

## Rebuild

Render `watch.html` at 1600x1000 with `deviceScaleFactor: 2`. The two watch mocks are
`watch-screen.html` at 432x432, 2x, rendered twice: plain for idle and with `?working` for the run.
