# DigitalMate Space / generated apps - English review material

English versions of the `demo_1208` design material: the 14-slide review deck and an annotated
device screenshot. Sources stay on the `demo_1208` branch of `openJiuwen-ai/DigitalMate`:

- `docs/assets/feature-design/bim-matter-app-review-v1.pptx`
- `docs/assets/feature-design/bim-matter-app-device.webp`
- RFC [#3387](https://github.com/openJiuwen-ai/DigitalMate/issues/3387), feature
  [#3388](https://github.com/openJiuwen-ai/DigitalMate/issues/3388), PR
  [#3389](https://github.com/openJiuwen-ai/DigitalMate/pull/3389) (merged into `demo_1208` on 2026-12-02)

## Files

| File | What it is |
|---|---|
| `bim-matter-app-review-v1.en.pptx` | The 14-slide deck with slide and table text in English; layout, colours and paging unchanged |
| `bim-matter-app-device-en.png` | The Pura screenshot with English labels added; app pixels are untouched |
| `space-screen-en.png` | English re-creation of the Space list screen (same layout, English text) |
| `space-screen-en.html` | Source of that re-creation (325x716, rendered with Playwright) |

## Notes

- The `.webp` is a single static screenshot, 325x716, one frame - not a recording. It shows the Space
  list only; no capture of the generated flight page exists in the repository.
- The deck translation is machine-assisted and reviewed slide by slide for overflow. Speaker notes
  remain in Chinese; the slide text is English.
- The deck describes `demo_1208` (BIM matter detection): on-device KEV decides create / update /
  confirm / skip, Hive generates and installs the app, BIM stores data, summaries and receipts.

## Rebuild

The translation is applied by replacing paragraph and table-cell text in the original PPTX, so the
source deck remains the layout authority. Canvas sizes, fonts and colours are inherited from it.

- The `space-screen-en` image is a faithful re-creation in HTML, not a pixel edit of the original; the exact HarmonyOS font and icon set are approximated.

