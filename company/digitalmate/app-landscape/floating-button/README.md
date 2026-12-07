# DigitalMate help in any app

One 1600x1000 slide (rendered at 2x), another “next surface” picture like HOPA Drive. DigitalMate is
on the left as the target experience; the real HOPA implementation is on the right.

## What the picture shows

- **Left — DigitalMate, target experience:** a faded messaging app with the DigitalMate mascot and
  the fan open (Ask, Guide me, Mic, Hide). This is a mock of the target DM experience, not a live DM
  capture; HOPA runs the feature today, DigitalMate is next after approval.
- **Right — the floating-button surface, real device:**
  1. **Float over any app** — the HOPA mascot over GitHub, with the fan open: Ask, Guide me,
     Microphone, Hide.
  2. **Guide the next step** — the in-place **Guide me** card with “Explain what you…” and the
     keyboard.
  3. **Working on it** — HOPA is reading the screen; the app stays behind the card.
- **Status:** “Implemented in the HOPA Android app today · next: DigitalMate after approval.”

The example is a real Guide me run on the GitHub app: the person asks HOPA to guide them, and the
card stays over the app while HOPA reads the screen.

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
| `app-mock.png` | Rendered messaging app used behind the DigitalMate mascot (target mock) |
| `bee.webp` | BeeBou, the DigitalMate mascot |
| `overlay-fan.jpg` | User’s device screenshot: fan over the GitHub app |
| `overlay-guide.jpg` | User’s device screenshot: Guide me card with “Explain what you…” |
| `overlay-working.jpg` | User’s device screenshot: Working on it / Reading the screen |

The fourth screenshot — the result card — was not used: it says it cannot make out any content on the
GitHub screen, which would show the feature failing. Send a successful result and it can become the
fourth frame.

## Caveats

- This is a HOPA Android feature. The slide does **not** claim DigitalMate ships it; the status line
  says HOPA today and DigitalMate after approval.
- The example is a Guide me run, not an action that changes an app. The sequence ends while HOPA is
  reading the screen; a successful result is still needed for the final frame.
- The working card is the real device state. The result screenshot that followed it reports a blank
  screen, so it was left out.
- The left phone is a target mock with a faded messaging app; the right three phones are real device
  screenshots of the HOPA implementation.

## Rebuild

Render `floating.html` at 1600x1000 with `deviceScaleFactor: 2` using Playwright.

