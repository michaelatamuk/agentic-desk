# Spaces landscape (demo_1208)

One 1600x1000 slide (rendered at 2x) that puts the same idea side by side:

- **DigitalMate Space** (left, product): the Chinese Space list from `demo_1208`, plus the generated
  paper-plane app that keeps 6.25 / 7.75 / 8.40 m.
- **Meta Muse Spaces** (top right, reference): a travel Space and a 3D BBQ game built inside Muse.
- **HOPA Spaces** (bottom right, sandbox): the user-made games and tools list, plus the
  *Unicorn Dice Race* game.

Arrows: **same pattern** between DigitalMate and Meta; **extends DM Space** from HOPA into the product.

## Naming

- DigitalMate calls the list entries **Space items**; opening one shows its **generated app**.
- Meta and HOPA call the mini-apps themselves **Spaces**.
- The footer of the slide states this difference.

## Sources

| Image | Source |
|---|---|
| `dm-space-list-cn.png` | Re-creation of the `demo_1208` Space screen (`space-bim-demo/space-screen-en.png`), translated back to Chinese; same layout and items. |
| `dm-space-app-cn.png` | Re-creation of the generated paper-plane app. The repo has no capture of the generated page; distances, dates and copy follow the `demo_1208` review material (6.25 / 7.75 / 8.40 m). |
| `meta-scotland.png` | Meta Muse Spaces marketing image (Scotland travel Space), via Design Compass, Nov 2026. |
| `meta-bbq.png` | Screenshot of a BBQ game built in a Muse Space, shared by Mark Zuckerberg, via AI Lately. |
| `hopa-list.png`, `hopa-app.png` | HOPA device screenshots supplied by the user, 2026-12-07. |

The Meta images are third-party references, used here to compare the pattern; they are not
DigitalMate assets.

## Rebuild

`spaces.html` is the layout source. Render with Playwright at 1600x1000, `deviceScaleFactor: 2`:

```js
const page = await browser.newPage({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 2 });
await page.goto('file:///.../spaces.html');
await page.screenshot({ path: 'spaces-landscape.png' });
```

The two DigitalMate screens are separate HTML files at 430x932 (`dm-space-list-cn.html`,
`dm-space-app-cn.html`), also rendered at 2x.

## Caveats

- The DigitalMate screens are high-fidelity re-creations, not live device captures: the installed
  build could not pass the mandatory mainland-phone binding, and the repository has no capture of
  the generated app page.
- The Meta images are reference material, not a claim that Meta copied DigitalMate or vice versa.
- HOPA screenshots are real device captures.
