# Ask by voice, one press away

One 1600x1000 landscape (rendered at 2x). DigitalMate on the left; the voice entry shown as a
reference/implementation pair on the right. **Not added to the PowerPoint yet.**

## The picture

- **Left - DigitalMate:** the same target mock used on the floating-button slide (BeeBou and the
  fan over a messaging app).
- **Top right - Grok (reference):** the iPhone Action Button set to Start Voice Chat, and the call in
  progress. Copy from Grok's own docs and demos: one press to talk, press again to hang up, Live
  Activity on the Lock Screen. Siri/Shortcuts also expose List Bots, Send Message, Start Dictation
  and Start Voice Chat; if no Bot is chosen, Grok asks which.
- **Bottom right - HOPA (now):** the Android launcher shortcut menu (Ask HOPA, Ask by voice) and the
  chat opening in `Listening…` with the red stop button.
- **Status:** implemented in HOPA Android today; next is DigitalMate after approval.

## The feature

Commit `9a5a2584` in HOPA: `feat(chat): ask by voice from a launcher shortcut`.

- Launcher shortcut **Ask by voice** (`hopa://voice`), beside **Ask HOPA**.
- The chat opens, the microphone starts, and the existing permission flow asks once.
- Android/Harmony have no Action Button; the equivalent is a **home-screen/service-card shortcut**,
  a **voice chat from a quick entry**, and the **share target from other apps** - not a copy of the
  hardware button.

## Sources

| Source | Use |
|---|---|
| HOPA commit `9a5a2584`; `shortcuts.xml` | `Ask HOPA` / `Ask by voice`; `hopa://voice` |
| HOPA `ChatScreen.kt`, `ChatViewModel.kt` | Auto-start mic; `Listening…`; red stop |
| Grok mobile docs | Action Button -> Start Voice Chat; press again; Live Activity; shortcuts |
| `grok-action.png`, `grok-calling.png` | Real Grok screenshots (Action Button setup and call) |
| `home-shortcut.png`, `chat-listening.png` | Recreated HOPA Android states, from the code |
| `dm-target.png` | The DigitalMate target mock from the floating-button slide |

## Caveats

- The HOPA Android home-screen and listening screens are recreations from the code, not device
  captures; the HOPA icon and mascot are real assets.
- The Grok screenshots are real third-party reference material, not DigitalMate assets.
- The status line keeps the implementation separate from the product: HOPA today, DigitalMate next.

## Rebuild

Render `voice-shortcut.html` at 1600x1000 with `deviceScaleFactor: 2`. The phone mocks are
`home-shortcut.html` and `chat-listening.html` at 430x932, 2x.
