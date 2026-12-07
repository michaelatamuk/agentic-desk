# Ask by voice from the home screen

One 1600x1000 landscape (rendered at 2x). DigitalMate on the left; the new HOPA voice entry on the
right. **Not added to the PowerPoint yet.**

## What it shows

- **Left - DigitalMate HarmonyOS:** the product context.
- **Right:**
  1. **Long-press HOPA** on the home screen: the launcher shows **Ask HOPA** and **Ask by voice**.
  2. **Ask by voice** opens the HOPA chat with the microphone already listening (`Listening…`, red
     stop button).
- **Panel:** the three steps, the Grok comparison, and the related share-target entry.

## The feature

Commit `9a5a2584` in HOPA: `feat(chat): ask by voice from a launcher shortcut`.

- Launcher shortcut **Ask by voice** (`hopa://voice`), alongside **Ask HOPA**.
- The chat opens, the microphone starts, and the existing permission flow asks once.
- This is the Android/Harmony equivalent of Grok's iPhone Action Button: a launcher shortcut rather
  than a hardware button.

Grok's model, used as the reference:

- iPhone Action Button -> Grok Bot -> Start Voice Chat; press/hold to talk, press again to hang up.
- Siri/Shortcuts expose List Bots, Send Message, Start Dictation, Start Voice Chat.
- Android has no Action Button; Grok uses a share target, Start dictation and Start voice chat.
- The lesson is the same: **home-screen/service-card shortcut, voice chat from a quick entry, share
  target from other apps** - not a copy of the hardware button.

## Sources and status

| Source | Use |
|---|---|
| HOPA commit `9a5a2584` | Shortcut `hopa://voice`, auto-start mic, permission once |
| HOPA `shortcuts.xml` | `Ask HOPA` and `Ask by voice` labels |
| HOPA `ChatScreen.kt`, `ChatViewModel.kt` | Opens the mic; `Listening…`; red stop |
| Grok Action Button description (user) | The competitor reference and the Android/Harmony lesson |

**Status:** implemented in HOPA Android today; next is DigitalMate after approval. The slide says this
explicitly and does not claim DigitalMate ships it.

## Caveats

- The home-screen shortcut menu and the listening chat are **recreations from the HOPA code**, not
  device captures. The HOPA mascot and app icon are real assets.
- The "VOICE IS ON" label is a presentation aid; the product shows `Listening…` and the red stop
  button.
- The Grok reference is used to explain the pattern, not as a claim that HOPA invented it.

## Rebuild

Render `voice-shortcut.html` at 1600x1000 with `deviceScaleFactor: 2`. The two phone mocks are
`home-shortcut.html` and `chat-listening.html`, rendered at 430x932, 2x.
