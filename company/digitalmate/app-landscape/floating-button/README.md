# DigitalMate help in any app

One 1600x1000 slide (rendered at 2x), another “next surface” picture like HOPA Drive. DigitalMate is
on the left as the target experience; the real HOPA implementation is on the right.

## What the picture shows

- **Left — DigitalMate, target experience:** a faded Chinese messaging app with the DigitalMate mascot and
  the fan open (Ask, Guide me, Mic, Hide). This is a mock of the target DM experience, not a live DM
  capture; HOPA runs the feature today, DigitalMate is next after approval.
- **Right — the floating-button surface, real device:**
  1. **Float over any app** — the HOPA mascot over GitHub, with the fan open: Ask, Guide me,
     Microphone, Hide.
  2. **Guide the next step** — the in-place **Guide me** card with “Explain what you…” and the
     keyboard.
  3. **From this screen** — the result card stays over the app.
- **Status:** “Implemented in the HOPA Android app today · next: DigitalMate after approval.”

The example is a real Guide me run on the GitHub app: the person asks HOPA to guide them, and the
result card stays over the app. In this particular run the card reports that it cannot make out the
screen, so it is a real but unsuccessful result.

## What the feature does

The implementation is in HOPA today. From Amir’s commits (`8cca2c76`, `44498d59`, `0d7b0f82`, `748caab0`, `9db34ec9`, `72f5450f`,
`a65c4ec9`, `fb305178`) and the overlay code:

- **Mascot icon** floats over the app in front; draggable; hidden over HOPA itself.
- **Fan:** **Ask**, **Guide me**, **Microphone**, **Hide**.
- **Ask:** an in-place card (“What should I do here?”), typed or spoken; runs on the app in front.
  The result card stays on top; a result with a conversation can offer **Open chat**.
- **Guide me:** step cards with “Step X of Y”, a highlight on the target, **Next / Skip / Stop**.
- **Approval:** risky actions show **Allow / Deny**; payment requires an explicit acknowledgement.
- Settings has the floating-button switch on “How HOPA acts”.

## Assets

| File | Source |
|---|---|
| `app-mock.png` | Rendered Chinese messaging app used behind the DigitalMate mascot (target mock) |
| `app-mock.html` | Source of the target mock screen |
| `bee.webp` | BeeBou, the DigitalMate mascot |
| `overlay-fan.jpg` | User’s device screenshot: fan over the GitHub app |
| `overlay-guide.jpg` | User’s device screenshot: Guide me card with “Explain what you…” |
| `overlay-result.jpg` | User’s device screenshot: result card (“From this screen”) |

The fourth screenshot is the result card. It reports that it cannot make out any content on the GitHub
screen, so this is a real but unsuccessful run. It is used because that is the frame that was requested.

## Caveats

- This is a HOPA Android feature. The slide does **not** claim DigitalMate ships it; the status line
  says HOPA today and DigitalMate after approval.
- The example is a Guide me run, not an action that changes an app. The result card reports a blank
  screen; a successful result would make a stronger example.
- The result card is the real device state from that run. It reports a blank screen, which is why the
  final frame reads as a failure rather than a success.
- The left phone is a target mock with a faded messaging app; the right three phones are real device
  screenshots of the HOPA implementation.

## Rebuild

Render `floating.html` at 1600x1000 with `deviceScaleFactor: 2` using Playwright.

