# Ask by voice, one press from the system

One 1600x1000 landscape (rendered at 2x). DigitalMate on the left; the same job shown twice on the
right, once as a Grok reference and once as HOPA today. **Not added to the PowerPoint yet.**

## The picture

- **Left - DigitalMate:** the same target mock used on the floating-button slide (BeeBou and the
  fan over a messaging app).
- **Top right - Grok · Ask by voice (reference):** two real Grok Bot for Android chat screenshots,
  both with the microphone in the composer, plus a small strip of Grok's Android default-assistant
  voice bar (waveform, settings, chat, mic, hang up) in the footer. Steps: set Grok Bot as the
  default assistant, press the assistant button and talk, or tap the mic in a chat.
- **Bottom right - HOPA · Ask by voice (now):** two visuals. The Android launcher shortcut menu
  (Ask HOPA, Ask by voice) and the chat opening in `Listening...` with the red stop button. Steps:
  long-press the icon, choose Ask by voice, the chat opens listening.
- **Status:** shipped in HOPA Android today; next is DigitalMate after approval.

Both cards are titled "Ask by voice" and both carry two visuals, so the comparison is the same job
with two different Android entries, not a feature against a platform.

## The feature

Commit `9a5a2584` in HOPA: `feat(chat): ask by voice from a launcher shortcut`.

- Launcher shortcut **Ask by voice** (`hopa://voice`), beside **Ask HOPA**.
- The chat opens, the microphone starts, and the existing permission flow asks once.
- Android and Harmony have no Action Button, so the equivalent is a **home-screen shortcut**, a
  **voice chat from a quick entry**, and the **share target from other apps** - not a copy of the
  iPhone hardware button.

## Sources

| Source | Use |
|---|---|
| HOPA commit `9a5a2584`; `shortcuts.xml` | `Ask HOPA` / `Ask by voice`; `hopa://voice` |
| HOPA `ChatScreen.kt`, `ChatViewModel.kt` | Auto-start mic; `Listening...`; red stop |
| Grok Bot mobile docs | Android composer mic; Start dictation / Start voice chat; share sheet |
| Grok Bot on X, 4 Dec 2026 | Set Grok Bot as the Android default assistant; the voice bar video |
| Play Store listing `ai.x.grok.bot` | `grok-android-chat.png`, `grok-android-finished.png` (real Android screenshots) |
| `home-shortcut.png`, `chat-listening.png` | Recreated HOPA Android states, from the code |
| `dm-target.png` | The DigitalMate target mock from the floating-button slide |

## Caveats

- The HOPA Android home-screen and listening screens are recreations from the code, not device
  captures; the HOPA icon and mascot are real assets.
- The Grok screenshots are real third-party reference material, not DigitalMate assets. The chat was
  cropped from the Play Store feature frame; the voice bar is a frame from Grok's own Android video.
- The status line keeps the implementation separate from the product: HOPA today, DigitalMate next.

## Rebuild

Render `voice-shortcut.html` at 1600x1000 with `deviceScaleFactor: 2`. The phone mocks are
`home-shortcut.html` and `chat-listening.html` at 430x932, 2x.
