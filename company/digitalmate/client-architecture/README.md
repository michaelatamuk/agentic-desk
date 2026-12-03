# DigitalMate HarmonyOS client architecture - English review deck

English version of `harmonyos-client-cutover-review-v1.pptx` from the DigitalMate repository
(`docs/assets/feature-design/`). Layout, colours, diagrams and pagination are the original ones; only
text was replaced. Speaker notes remain in Chinese.

## Files

| File | What it is |
|---|---|
| `harmonyos-client-cutover-review-v1.en.pptx` | 14-slide deck, English slide and table text |
| `slides/slide-01.png` ... `slide-14.png` | 1600x900 exports of every slide |

The architecture pictures are slides **3** (HM-D1 device authorization), **5** (project entry and
dependencies), **6** (HM-S1 send path), **7** (sending and admission sequence), **8** (HM-S2 lost
calendar receipt), **10** (HM-C1 network contract).

## Source

- Deck: `docs/assets/feature-design/harmonyos-client-cutover-review-v1.pptx`
- Spec: `docs/implementations/contracts/harmonyos-client-cutover-v1.md`
- Issues: #2408 (tracking), #2469 (code), #2110 / #2111 (layout and client design)

## Notes

- Translation is machine-assisted and was checked slide by slide for overflow; three label boxes are
  narrow, so their English labels are shortened ("Verify", "Sign-off", "People").
- The deck is a review proposal (design v1, status proposed); it is not a statement of shipped
  behaviour.
- No font or asset substitution: the original theme and fonts are used.
