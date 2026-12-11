# About artwork

The final artwork is supplied in `docs/images/pixel_arts/`. The site serves byte-for-byte PNG copies from `public/assets/characters/` through the shared base-path helper.

| Panel | Original | Production asset | Native canvas |
| --- | --- | --- | --- |
| Character | `body_pixelart.png` | `victor-full-body.png` | 704 × 1408 px |
| Portrait | `portrait_pixelart.png` | `victor-portrait.png` | 1024 × 1024 px |
| Companion | `oona_pixelart.png` | `oona.png` | 1024 × 1024 px |

All three canvases have fully transparent background pixels and some partially transparent edge pixels. The character shows shoes and hair within the canvas. Victor’s portrait ends at the shoulders, and Oona’s portrait ends across the lower fur at the supplied canvas edge. The site displays the whole canvas as supplied.

`src/assets.ts` records each production path, native dimensions and alt text. The About styles set display widths, retain the intrinsic aspect ratios and use pixelated rendering. The existing provisional SVG artwork used elsewhere retains its placeholder labels.

Future animation frames must share the same canvas and consistent character positioning. Agree the exact frame counts and dimensions before artwork creation. Oona’s existing opening reaction moves the current portrait.
