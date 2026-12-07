# Ask by voice, one press from the system

One 1600x1000 landscape (rendered at 2x). DigitalMate on the left; the same job shown twice on the
right, once as a Grok reference and once as HOPA today. **Not added to the PowerPoint yet.**

## The picture

- **Left - DigitalMate:** the same target mock used on the floating-button slide (BeeBou and the
  fan over a messaging app).
- **Top right - Grok · Ask by voice (reference):** in order. **Out of any app:** the Android assistant
  panel (waveform, settings, chat, mic, hang up) on the same Android home screen used for HOPA,
  dimmed, built from Grok's own Android announcement video. **In the app:** a real Grok Bot for Android chat with the mic in the composer.
- **Bottom right - HOPA · Ask by voice (now):** in the same order. **Out of any app:** the Android
  launcher shortcut menu (Ask HOPA, Ask by voice). **In the app:** the chat opening in `Listening...`
  with the red stop button.
- **Status:** shipped in HOPA Android today; next is DigitalMate after approval.

All four phones use the same frame and the same size (140x295 in the slide, 430x932 at 2x in the
mocks), so the two cards compare like for like.

Both cards are titled "Ask by voice" and both pair an out-of-app entry with the in-app result, so the
comparison is the same job through two different Android entries.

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
| Play Store listing `ai.x.grok.bot` | `grok-android-chat.png` (real Android screenshot) |
| `grok-panel-phone.html` / `.png` | Composed phone mock: Grok's real panel over the Android home screen |
| `home-shortcut.png`, `chat-listening.png` | Recreated HOPA Android states, from the code |
| `dm-target.png` | The DigitalMate target mock from the floating-button slide |

## Caveats

- The HOPA Android home-screen and listening screens are recreations from the code, not device
  captures; the HOPA icon and mascot are real assets.
- The Grok screenshots are real third-party reference material, not DigitalMate assets. The chat was
  cropped from the Play Store feature frame. The assistant phone is a composed mock: Grok's real panel
  from its Android video, over a recreated Android home screen - not a device capture. Both left
  phones use that same home screen and the same dim, so they read as the same situation.
- The status line keeps the implementation separate from the product: HOPA today, DigitalMate next.

## Rebuild

Render `voice-shortcut.html` at 1600x1000 with `deviceScaleFactor: 2`. The phone mocks are
`home-shortcut.html` and `chat-listening.html` at 430x932, 2x.
