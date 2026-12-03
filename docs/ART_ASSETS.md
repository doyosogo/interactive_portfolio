# Artwork replacement

The original SVGs under `public/assets/placeholders/` use integer-aligned shapes and native viewBoxes. The site reserves image space using those native dimensions and scales artwork proportionally.

| Artwork | Native canvas | Final form | Suggested filename |
| --- | --- | --- | --- |
| Victor portrait | 128 × 128 px | Transparent PNG, head and shoulders | `victor-portrait.png` |
| Victor full-body | 96 × 160 px | Transparent PNG, optional | `victor-full-body.png` |
| Oona seated | 48 × 48 px | Transparent PNG with the whole seated Ragdoll and raised tail inside the canvas | `oona.png` |

1. Export the final art as a transparent PNG at the exact native size. Keep the artwork inside the canvas.
2. Put the file in `public/assets/characters/`.
3. Update the corresponding entry in `src/assets.ts`. For example, set the portrait path to `assets/characters/victor-portrait.png` with no leading slash. Keep its width and height at 128, describe the actual artwork in its alt text and set `placeholder` to `false`. Leave the full-body placeholder selected until replacement art exists.
4. Run `npm run build` and preview it beneath `/interactive_portfolio/`. Check image loading, proportions, labels and framing at desktop and phone widths.

Future animation frames must share the same canvas and consistent character positioning. Agree the exact frame counts and dimensions before artwork creation.

Oona’s current opening reaction moves the existing seated illustration. Future walking or other pose-based animation would need approved sprite frames at the agreed canvas size.
