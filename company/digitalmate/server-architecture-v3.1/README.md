# DigitalMate server architecture v3.1, English edition

English edition of the 12-page deck `foundation-HostAPI-v3.1.pdf` (5 November 2026): every page is
translated, redrawn as SVG, and assembled into a PowerPoint with speaker notes.

The original is a diagram deck, not a text document, so each page is one diagram. English labels are
longer than the Chinese ones; the redraw re-wraps and re-fits each box instead of shrinking the text
to fit the original geometry.

## Files

| File | What it is |
|---|---|
| `2026-11-05-server-architecture-v3.1-en.pptx` | 14 slides: cover, contents, the 12 diagram pages. Speaker notes carry the full text of each page |
| `2026-11-05-server-architecture-v3.1-en.md` | One-to-one English translation of the 12 pages, labels in reading order |
| `diagrams/en/01-architecture.svg` … | The 12 pages redrawn in English; vector, opens in a browser or editor |
| `diagrams/zh/01-architecture.svg` … | The same pages rendered from the sources without translation, for comparison |
| `build/` | The pipeline that produces the SVGs and the deck |

Page numbers and file names line up: `diagrams/en/04-live.svg` is page 04, "Continue(S) hits Live".

## Rebuilding

The `.excalidraw` sources stay in the DigitalMate repository under `docs/assets/v31-server-migration/`.
The build reads them, applies `build/translations.tsv`, and writes the English SVGs.

```sh
# 1. diagrams, pointed at a DigitalMate checkout
node build/render-diagrams.mjs <digitalmate>/docs/assets/v31-server-migration build/translations.tsv diagrams/en

# 2. rasters (needs playwright)
npm install playwright
node build/svg-to-png.mjs diagrams/en /tmp/dm-png 3

# 3. deck (needs python-pptx)
py -3.13 build/build-deck.py --png /tmp/dm-png --md 2026-11-05-server-architecture-v3.1-en.md --out 2026-11-05-server-architecture-v3.1-en.pptx
```

## Notes

- Labels are matched to the originals by position; all 251 distinct strings are translated.
- Sequence-diagram labels stay inside their lifeline gap and wrap to two lines where English needs
  the room, rather than crossing the lifelines or dropping to unreadable type.
- The deck embeds 3x rasters, so it opens and prints without the fonts or the SVG files.
- This is a reading aid for the v3.1 server design. The DigitalMate repository remains the source of
  truth; the `.excalidraw` files there are the editable originals.
- The separate November architecture-and-AI-development deck is catalogued in
  [`../assets/architecture/`](../assets/architecture/).
