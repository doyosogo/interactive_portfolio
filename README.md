# Victor's pixel desktop

Victor Godoy's software development portfolio. The portfolio includes shareable case studies for PAWTEL, Rostaroo, Rip and Sleeve, Anivue and GymQuest, evidence-backed Skills and a searchable Tools catalogue.

## Screenshots

[![Victor’s pixel desktop welcome window, introduction and Frankie’s labelled pixel-art placeholder](docs/images/portfolio/01-home-desktop.png)](docs/images/portfolio/01-home-desktop.png)

| Projects | Tools catalogue |
| --- | --- |
| [![Project windows for PAWTEL, Rostaroo, Rip and Sleeve, Anivue and GymQuest, including Rostaroo’s premium dashboard and official logo](docs/images/portfolio/02-projects-desktop.png)](docs/images/portfolio/02-projects-desktop.png) | [![Tools search for React with React Router selected and links to project evidence](docs/images/portfolio/05-tools-desktop.png)](docs/images/portfolio/05-tools-desktop.png) |
| Featured and additional projects | Tool search and linked project evidence |
| **PAWTEL booking demo** | **Rostaroo roster demo** |
| [![PAWTEL case-study window with a fictional three-night booking quote and awaiting-payment status](docs/images/portfolio/03-pawtel-demo.png)](docs/images/portfolio/03-pawtel-demo.png) | [![Rostaroo case-study window showing the published fictional café roster](docs/images/portfolio/04-rostaroo-demo.png)](docs/images/portfolio/04-rostaroo-demo.png) |
| Fictional host acceptance and AUD pricing | Fictional roster after first publication |
| **About and Oona** | **Mobile welcome** |
| [![About collage with Victor’s full-body artwork and portrait, with Oona’s artwork and introduction](docs/images/portfolio/06-about-desktop.png)](docs/images/portfolio/06-about-desktop.png) | [![Responsive portfolio welcome window and navigation at 390 pixels wide](docs/images/portfolio/07-home-mobile.png)](docs/images/portfolio/07-home-mobile.png) |
| About windows and Oona’s introduction | Responsive layout at 390px |

The booking and roster images show fictional browser simulations. The Rostaroo project card shows the full application’s Manager Dashboard with synthetic Banksia Café data. See the [capture record and regeneration instructions](docs/images/portfolio/README.md).

## Setup and preview

Use Node 22.13 or newer within the Node 22 release line, or Node 24. Use the existing Vite preview in Terminal 3. To start it on a fresh checkout, run the following from the repository root. Keep Terminal 2 free for Git.

```sh
npm ci
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

Open [the local portfolio](http://127.0.0.1:5173/interactive_portfolio/). Use Ctrl+C to stop the server.

| Script | Purpose |
| --- | --- |
| `npm run dev` | Serve the development site. |
| `npm run lint` | Run ESLint. |
| `npm run test:run` | Run the Vitest and React Testing Library behaviour tests. |
| `npm run build` | Check TypeScript and produce the static site in `dist/`. |
| `npm run portfolio:pdf` | Build the print view and refresh the downloadable selected-work PDF with installed headless Chrome. |
| `npm run screenshots` | Build and refresh all or selected README captures using installed headless Chrome. |
| `npm run preview` | Serve an existing build locally at [the production preview URL](http://localhost:4173/interactive_portfolio/) when the default port is available. |

The portfolio is live on [GitHub Pages](https://doyosogo.github.io/interactive_portfolio/). Vite and the public asset helper use the repository subpath. GitHub Actions checks pushes to `main` and pull requests on Node 24. A separate manual workflow publishes the production `dist/` artifact from `main` after review. See the [deployment record and runbook](docs/DEPLOYMENT.md).

## Content and artwork

Edit the welcome and About copy in `src/content.ts` and the case studies, skill evidence and galleries in `src/projects.ts`. The project cards show application screenshots with captions. The About panels display the final pixel artwork for Victor and Oona. Frankie uses a labelled SVG placeholder. Project links use `#project-pawtel`, `#project-rostaroo`, `#project-rip-and-sleeve`, `#project-anivue` and `#project-gymquest`. PAWTEL, Rostaroo and Rip and Sleeve are featured, followed by Additional projects. Any case study can be opened directly or revisited with Back and Forward. PAWTEL links to its existing external browser-only showcase. Rostaroo presents a completed full-stack MVP for Australian hospitality, with the official logo, premium desktop and mobile application captures and a separate simplified browser roster demo. Rip and Sleeve links to its live Pokémon pack simulator and shows the shop, reveal, collection and binder. Anivue links to its live catalogue prototype. GymQuest is presented through source and screenshots. See [project evidence and gallery provenance](docs/PROJECT_EVIDENCE.md). Email, LinkedIn and CV links are unset. See the [About artwork details](docs/ART_ASSETS.md) and [remaining work](docs/ROADMAP.md).

## Downloadable portfolio companion

The [four-page selected-work PDF](public/downloads/victor-godoy-portfolio.pdf) is available from **Contact → Download portfolio PDF**. Preview the [print presentation in Terminal 3](http://127.0.0.1:5173/interactive_portfolio/?print=1). The presentation draws from the website’s introduction, project registry, skills and tools. Rostaroo’s page includes the official logo, one premium Manager Dashboard capture and a concise engineering summary.

Run `npm run portfolio:pdf` from the repository root with dependencies and Google Chrome installed. The command builds from fresh source, uses a temporary browser profile and a separate loopback preview on port 4190, then writes the PDF to `public/downloads/victor-godoy-portfolio.pdf` and copies it into that build’s `dist/downloads/`. Ordinary production builds include the saved PDF. Use `CHROME_BIN` for a different Chrome executable or `PORTFOLIO_PDF_PORT` if the capture port is in use.

Regenerate and review every page when the selected project copy, screenshots or links change. Check pagination, selectable text and link destinations, then compare the PDF under `public/downloads/` with the copy in `dist/downloads/`.

The published Rostaroo 2.0 portfolio update includes a four-page, 4,867,080-byte PDF and refreshed Projects, Rostaroo demo and About images. See the capture record for the current revision of each image. To reproduce the selective refresh, run `npm run screenshots -- 02-projects-desktop 04-rostaroo-demo 06-about-desktop`. [Capture record](docs/images/portfolio/README.md)

## Project window controls

Open a case study from Projects, Skills, Tools or a direct project link. On a wide desktop with a fine pointer, drag the title area. On wide layouts, **Move** reveals directional buttons and **Reset position**. Narrow layouts centre the window.

**Minimise** releases the modal and focuses **Restore** in the taskbar above Projects. The project URL, form values, demo state and case-study scroll position stay with the window. **Restore** returns focus to **Minimise**. Selecting the same project link also restores it.

**Close** from either location ends the session and follows project navigation. Selecting a different project, following a section link or leaving the project through browser history also discards the current session. Opening a direct project link, refreshing or returning through browser history opens a fresh visible window. **Hide demo** resets only the demo. Window movement, minimisation and restoration leave browser history unchanged.

## PAWTEL booking demo

Open [PAWTEL in the local preview](http://127.0.0.1:5173/interactive_portfolio/#project-pawtel) and choose **Try booking demo**. In **Owner preview**, choose a check-in of today (UTC) or later and a check-out three days afterwards. Review the **$171.77 AUD** total and submit. Switch to **Host preview** and accept or decline. Acceptance ends the simulation at **Awaiting payment**.

The listing, pet and roles are fictional. The demo holds its state in memory and makes no application API calls. **Reset demo** clears both dates and the request, restores Owner preview and focuses the demo heading. Hiding the demo, closing PAWTEL, navigating to another case study or reloading discards the session. See the [PAWTEL evidence and scope](docs/PROJECT_EVIDENCE.md#in-portfolio-booking-demonstration).

## Rostaroo roster demo

Open [Rostaroo in the local preview](http://127.0.0.1:5173/interactive_portfolio/#project-rostaroo) and choose **Try roster demo**. Manager preview opens the fictional Paperbark Corner Café roster for **7–13 December 2026** in Adelaide time.

1. In **Employee preview**, check that the draft shifts are hidden. Return to **Manager preview** and add Ada’s suggested Monday shift from **10:00 to 12:00**. It starts exactly when her existing shift ends.
2. Try an overlapping shift to see a blocking error. For an advisory warning, try Ada from **12:00 to 13:00** on Monday. Review and acknowledge the warning before publishing, or remove the assignment.
3. Publish and switch to **Employee preview**. Use **View employee** to see each person’s own published shifts.

The demo stops at first publication. The full Rostaroo application handles later changes through recorded amendments. **Reset demo** restores the example draft, Manager preview, default form and employee selection. Hiding the demo, closing Rostaroo, changing case studies or refreshing discards the session. See the [Rostaroo evidence and scope](docs/PROJECT_EVIDENCE.md#in-portfolio-roster-demonstration).

## Tools catalogue

The [Tools section](http://127.0.0.1:5173/interactive_portfolio/#tools) covers familiarity across projects, coursework, design and daily development. Search by name or alias, narrow by category and select a tool for details. Project links appear where the source supports the association. Tools filters are independent of Skills.

Edit catalogue records in `src/tools.ts` and record the basis for project links and additions in [TOOLS_INVENTORY.md](docs/TOOLS_INVENTORY.md).

## Review a production build

Run `npm run lint`, `npm run test:run` and `npm run build`. To review the build separately from the dev server, run `npm run preview -- --host 127.0.0.1 --port 4188 --strictPort` and open [the production preview](http://127.0.0.1:4188/interactive_portfolio/).

In Tools, search for Postgres or React Query, combine a query with the category filter and use Reset filters to restore the catalogue. Open a case study from a tool detail and check that Close returns focus to its link. Check the direct project hashes and refresh, close with Escape, and use Back and Forward. On a phone-sized viewport, scroll the case study and check that the Close button remains reachable. Select JavaScript to see PAWTEL’s test runner, Rip and Sleeve’s browser interactions and GymQuest’s progression rules, then select All projects to restore the full collection. In Tools, open an Anivue case study from AniList API and check that closing restores focus. Check that Oona still opens by keyboard or touch. The jsdom test suite verifies application behaviour. Native modal focus, scrolling and Escape need a browser.
