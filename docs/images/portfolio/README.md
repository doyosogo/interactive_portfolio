# Portfolio screenshot gallery

These images are genuine renders of the local production build served beneath `/interactive_portfolio/`. The gallery includes final About artwork, Frankie’s placeholder and fictional simulations.

| Image | Framing and state |
| --- | --- |
| [01-home-desktop.png](01-home-desktop.png) | Desktop navigation and introduction with Frankie’s labelled placeholder artwork. |
| [02-projects-desktop.png](02-projects-desktop.png) | Projects section with application screenshots for PAWTEL, Rostaroo and Rip and Sleeve, followed by Anivue and GymQuest under Additional projects. |
| [03-pawtel-demo.png](03-pawtel-demo.png) | Cropped case-study window with Host preview after a fictional three-night request was accepted. The $171.77 AUD quote and awaiting-payment status remain visible. |
| [04-rostaroo-demo.png](04-rostaroo-demo.png) | Cropped case-study window with Manager preview after adding Ada’s Monday shift and publishing the sample roster. |
| [05-tools-desktop.png](05-tools-desktop.png) | Tools controls filtered by React, with React Router selected and its three case-study links visible. |
| [06-about-desktop.png](06-about-desktop.png) | Full About collage with Victor’s final full-body artwork and portrait, and Oona’s final portrait with her introduction open. |
| [07-home-mobile.png](07-home-mobile.png) | Mobile navigation and introduction at 390px wide, with the welcome content stacked. |

Desktop captures use a 1440 × 1080 viewport. The mobile capture uses 390 × 920. Images are cropped to their relevant rendered regions and saved as lossless PNGs at device scale 1. The script waits for fonts and visible artwork, emulates reduced motion and opens a fresh document for each capture.

## Regenerate

Use a supported Node version, installed project dependencies and an existing Google Chrome installation. From the repository root:

```sh
npm ci
npm run screenshots
```

The capture command builds a fresh `dist/` and starts its own strict loopback preview on port 4189. Use `PORTFOLIO_CAPTURE_PORT` to select another free port, and `CHROME_BIN` to point to an installed Chrome executable if it is in a different location. Temporary files and the isolated Chrome profile are kept under the ignored `node_modules/` directory and removed at the end. Terminal 3’s dev server stays running. With no arguments, the script refreshes all seven images. To refresh just the Projects, Rostaroo demo and About captures, pass their filenames without the `.png` extension:

```sh
npm run screenshots -- 02-projects-desktop 04-rostaroo-demo 06-about-desktop
```

Only the selected images and their provenance rows are replaced. Review the resulting images before committing them.

PAWTEL’s check-in is seven days ahead of the capture’s UTC date, with checkout three days after check-in. Rostaroo uses its fixed fictional sample week. The screenshots depict browser simulations.

<!-- capture-metadata:start -->
| File | Dimensions | Captured (UTC) | Portfolio source |
| --- | --- | --- | --- |
| `01-home-desktop.png` | 1440 × 682 px | 2026-12-03 | `8891b59fde3cfea206657d513f31e2c93bfd4045` |
| `02-projects-desktop.png` | 1161 × 1828 px | 2026-12-11 | `4c48ac4d044d75847a49321fb3d151f3ced1765f (with local site changes)` |
| `03-pawtel-demo.png` | 874 × 571 px | 2026-12-03 | `8891b59fde3cfea206657d513f31e2c93bfd4045` |
| `04-rostaroo-demo.png` | 874 × 799 px | 2026-12-04 | `6297ea0775795126ebec8cd24436edfffec0a4b1 (with local site changes)` |
| `05-tools-desktop.png` | 1161 × 718 px | 2026-12-03 | `8891b59fde3cfea206657d513f31e2c93bfd4045` |
| `06-about-desktop.png` | 1161 × 872 px | 2026-12-11 | `f66fd4bea3d659182d801d369943429e1f675529 (with local site changes)` |
| `07-home-mobile.png` | 390 × 838 px | 2026-12-03 | `8891b59fde3cfea206657d513f31e2c93bfd4045` |
<!-- capture-metadata:end -->
