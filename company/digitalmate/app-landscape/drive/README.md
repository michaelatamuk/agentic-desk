# DigitalMate in the car

One 1600x1000 slide (rendered at 2x) for the next surface after the phone:

- **Left — DigitalMate:** the same conversation that holds the day. The mock chat uses the
  *Hanukkah Family Event* from the HOPA Drive screenshot, with the reminder and the parking plan.
- **Right — HOPA Drive:** the actual Android Auto screen (DHU capture, cropped to the car display),
  plus what the surface allows: next trip, parking and charging, Ask HOPA, and navigation handoff.
- **Bridge:** *same assistant* — the phone keeps the full agent, approvals and payments; the car gets
  one glanceable action at a time.

The point is the next step, not a gap in today's DigitalMate: the assistant already knows the day,
and HOPA Drive is the safe way to use it while driving.

## What HOPA Drive allows

From `hopa/apps/android/feature/car` and `docs/project/plan/android-auto/README.md`:

| Surface | What it does |
|---|---|
| Home | Next calendar event, destination, ETA, one parking pick, **Ask HOPA**, **Take me there**, **Other options** |
| Parking / charging | Places near the destination; live where a provider exists, honest when not |
| Ask HOPA | Voice request; the full answer finishes on the phone |
| Navigation | Hands the route to the car's navigation; no custom turn-by-turn |
| Other options | Charging, a late-message draft, and any request handed to the phone |

Safety rules from the code: no payments, checkout or card entry in the car; no reading other apps;
no accessibility overlay; the car never gets the full chat or screen tree.

## Sources

| Asset | Source |
|---|---|
| `hopa-drive-screen.png` | User's DHU photo (2026-12-07), cropped to the Android Auto display; the media rail is part of the car UI |
| `dm-car-chat.png` | Re-creation in the DigitalMate Home/chat style, using the same event; not a device capture |
| `dm-in-the-car.png` | Playwright render of `dm-in-the-car.html` at 1600x1000, 2x |

The "Live parking is unavailable right now" line in the screenshot is the real live state at capture
time, not an invented value. The slide calls this out as "honest when not" rather than hiding it.

## Rebuild

```js
// screen
await page.setViewportSize({ width: 430, height: 932 });
await page.screenshot({ path: 'dm-car-chat.png' });
// slide
await page.setViewportSize({ width: 1600, height: 1000 });
await page.screenshot({ path: 'dm-in-the-car.png' });
```

Render both at `deviceScaleFactor: 2`.

## Caveats

- The DM screen is a re-creation for the slide, not a live capture. The car screen is a real DHU
  capture.
- The event title is kept in English because it comes from the calendar; the DM copy is Chinese to
  match the product screens used in the other landscapes.
- HOPA Drive is a prototype; the slide presents it as the next surface, not as shipped product.
