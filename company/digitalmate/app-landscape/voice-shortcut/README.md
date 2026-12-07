# Ask by voice, one press from the home screen

One 1600x1000 landscape (rendered at 2x). DigitalMate on the left; the voice entry shown as a
reference/implementation pair on the right. **Not added to the PowerPoint yet.**

## The picture

- **Left - DigitalMate:** the same target mock used on the floating-button slide (BeeBou and the
  fan over a messaging app).
- **Top right - Grok Bot on Android (reference):** a real Grok Bot for Android screenshot of a chat
  with the microphone in the composer, plus the documented entry points: open a chat and tap the
  mic for **Start dictation**, an empty composer also shows the waveform for **Start voice chat**,
  and another app can share into **Grok Bot** through the Android share sheet.
- **Bottom right - HOPA (now):** the Android launcher shortcut menu (Ask HOPA, Ask by voice) and the
  chat opening in `Listening...` with the red stop button.
- **Status:** shipped in HOPA Android today; next is DigitalMate after approval.

The reference is deliberately the Android app, not the iPhone Action Button: on Android there is no
hardware button to claim, so the comparison is the in-app mic and the share sheet against a
home-screen shortcut.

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
| Play Store listing `ai.x.grok.bot` | `grok-android-chat.png` (real Grok Bot for Android screenshot) |
| `home-shortcut.png`, `chat-listening.png` | Recreated HOPA Android states, from the code |
| `dm-target.png` | The DigitalMate target mock from the floating-button slide |

## Caveats

- The HOPA Android home-screen and listening screens are recreations from the code, not device
  captures; the HOPA icon and mascot are real assets.
- The Grok screenshot is real third-party reference material, not a DigitalMate asset. It was
  cropped from the Play Store feature frame (the device frame and headline are not included).
- The status line keeps the implementation separate from the product: HOPA today, DigitalMate next.

## Rebuild

Render `voice-shortcut.html` at 1600x1000 with `deviceScaleFactor: 2`. The phone mocks are
`home-shortcut.html` and `chat-listening.html` at 430x932, 2x.
