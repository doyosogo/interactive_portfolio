# Project evidence

Reviewed 3 December 2026 using committed Git objects. The revisions below matched the local `origin/main` references. Public GitHub API responses confirmed both repositories are public. The PAWTEL showcase URL returned HTTP 200 with the expected page title. Its browser journey and the sibling test suites were reviewed through source and documentation.

## PAWTEL

- Repository and revision — [public source](https://github.com/doyosogo/Pawtel/tree/d63d519d16c9eba8656a666ba9f572fa746f2b63), `d63d519d16c9eba8656a666ba9f572fa746f2b63`.
- Scope and contribution — `README.md`, `docs/portfolio-case-study.md` and committed history describe the pet-boarding MVP for owners and hosts, the shared interface and the booking backend.
- React, TypeScript and interface design — `frontend/src/features/listings/SearchBar.tsx`, `frontend/src/features/bookings/api.ts`, `frontend/src/features/bookings/BookingRequest.tsx`, `frontend/src/features/host/ListingFormPage.tsx` and `frontend/showcase-e2e/showcase.spec.ts` support search, listing and request flows. `frontend/src/showcase/adapter.ts` supports browser-only synthetic actions and reset.
- Python, FastAPI, PostgreSQL and SQL — `backend/app/api/v1/bookings.py` and `backend/app/services/bookings.py` contain the role-specific routes and transactional capacity recheck. `backend/app/services/discovery.py` computes peak occupancy with a SQL window query. `backend/tests/integration/test_booking_concurrency.py` exercises competing acceptances on separate connections. `backend/app/services/pricing.py` and `backend/app/payments/webhooks.py` support the server-owned price and sandbox payment description.
- JavaScript, Git/GitHub and Docker — `frontend/e2e/run.mjs` coordinates an isolated browser test run, and `.github/workflows/ci.yml` defines GitHub Actions jobs with disposable PostgreSQL service containers.
- Hosting and limits — `README.md`, `docs/frontend-showcase.md` and `render.yaml` document the live synthetic Vercel showcase and prepared, inactive full-stack Render deployment. Stripe is sandbox-only. Email delivery and recovery are absent. Hosted Cloudinary acceptance remains manual. Production readiness, real payments, provider acceptance, and current sibling CI results are outside the verified claims.

### Screenshot provenance

The files below were copied unchanged from the reviewed commit’s `docs/images/` into the portfolio’s `public/assets/projects/`. The source’s `docs/images/README.md` records the capture from the synthetic hosted showcase. Visual inspection confirmed the synthetic notice and fictional stays and hosts.

| Source filename | Shown in portfolio |
| --- | --- |
| `pawtel-home.png` | Marketplace search |
| `pawtel-listing.png` | Stay details and availability |
| `pawtel-host-dashboard.png` | Host workspace |

The project card uses the marketplace screenshot and PAWTEL’s paw mark, extracted from the header icon in `frontend/src/components/Icon.tsx` at revision `b089536746db78b0968898d819037d72faabab8e`.

### In-portfolio booking demonstration

Milestone 5 reviewed PAWTEL’s committed `d63d519d16c9eba8656a666ba9f572fa746f2b63` again. The portfolio implementation is in `src/demos/`.

| Rule | Committed PAWTEL evidence |
| --- | --- |
| Booking dates | `backend/app/services/bookings.py` accepts check-ins from today in UTC and requires checkout strictly after check-in. `frontend/src/features/listings/search.ts` checks date-only strings and their ordering. The frontend showcase checks against local today. The portfolio uses the backend’s UTC rule. |
| Price | `backend/app/services/pricing.py` and `backend/tests/test_pricing.py` use integer AUD cents, a per-night base plus any extra-pet charge and a 10% service fee rounded half up. One eligible pet in the demo means no extra-pet charge. |
| Workflow | `backend/app/api/v1/bookings.py`, `backend/app/services/bookings.py` and `docs/booking-state-machine.md` describe owner submission to `REQUESTED` and host transitions to `DECLINED` or `AWAITING_PAYMENT`. Dates and totals are snapped at submission. `CONFIRMED` requires a separate payment success in the full application. |
| Showcase | `frontend/src/showcase/adapter.ts` and `frontend/src/showcase/fixtures.ts` were reviewed for the synthetic owner/host journey and date-only quotes. The portfolio implements equivalent relevant rules with new fixtures. No PAWTEL source, fixtures or dependencies were copied. |

Wattle Lane Garden Stay in Adelaide has a fictional $52.05 AUD nightly rate. Sam requests boarding for Biscuit, an eligible dog, and Alex is the host. The example uses a single stay request and stops after a host decision. The full application’s accounts, pet selection, availability and capacity checks, deadline, cancellation, checkout and webhook confirmation are outside this demo. No network, storage or payment integration is used by the demo.

The demo captures today’s UTC date on entry and on Reset so the session has a stable date boundary. Reset returns to Owner preview with blank dates and no request. Hide, close, navigation away from PAWTEL and refresh discard the session. Reopening starts a new one. The existing PAWTEL project hash and dialog history are shared by the demo entry point.

Component and reducer tests use a fixed clock and hand-calculated totals. They cover invalid dates, price changes, submission snapshots, both responses, blocked repeat actions, reset and opening and closing the containing case study. These tests exercise the portfolio simulation. PAWTEL’s separate application and test suite were reviewed through committed source. Headless Chrome exercised the native date controls, both host outcomes, reset and modal focus at desktop, 390px and 320px. During the browser checks, the HTTP traffic consisted of static portfolio requests, with no Fetch or XHR calls. Phone checks used viewport and touch emulation.

## Rostaroo

Milestone 13 reviewed committed Rostaroo revision `5a0f73c3228f5c31f4c7261cbd062b5e88cf3e88` (4 December 2026, Adelaide), matching the local `origin/main` reference. The premium capture commit follows the 4 December portfolio-readiness documentation commit `960495f` and the last application redesign commit `90002a8`. [Public repository](https://github.com/doyosogo/rostaroo)

| Claim | Reviewed source paths |
| --- | --- |
| Australian hospitality MVP, weekly rostering and published amendments | `README.md`, `docs/workflows.md`, `frontend/src/Roster.tsx`, `RosterGrid.tsx`, `RosterAmendments.tsx`, `backend/app/api/rosters.py`, `amendments.py` |
| Role-based permissions, organisation isolation, one organisation through self-service onboarding | `backend/app/api/security.py`, `organisations.py`, `invitations.py`, `backend/app/models/accounts.py`, `docs/workflows.md` |
| Personal published schedules, calendar, availability, time off and request tracking | `frontend/src/MyShifts.tsx`, `Availability.tsx`, `TimeOff.tsx`, `ShiftChanges.tsx`, `backend/app/api/schedules.py`, `availability.py`, `time_off.py`, `shift_changes.py` |
| Overlap prevention, locks, stale review checks and transactional cover/swap approvals with durable history | `backend/app/services/scheduling.py`, `roster_availability.py`, `backend/app/api/rosters.py`, `amendments.py`, `shift_changes.py`, `backend/app/models/rosters.py`, `amendments.py`, `shift_changes.py`, `docs/architecture.md` |
| React/TypeScript redesign through the same REST boundary and backend rules | `frontend/src/ManagerDashboard.tsx`, `MyShifts.tsx`, `api.ts` and workspace CSS, plus `docs/architecture.md` |
| Reproducible PostgreSQL 17 schema and separate validation layers | `compose.yaml`, `backend/migrations/versions/`, `backend/tests/conftest.py`, `.github/workflows/ci.yml`, `frontend/package.json`, `frontend/src/*.test.tsx`, `docs/manual-qa.md`, `scripts/capture_portfolio.py` |

### Validation evidence

The supplied baseline is 230 automated passes, comprising 86 frontend tests across 10 files and 144 PostgreSQL-backed backend tests, plus separate real-browser acceptance and responsive checks. The committed source documents the Vitest and Pytest suites, the PostgreSQL 17 CI setup, Playwright browser workflows and a manual checklist at 320, 390, 768, 1024 and 1440 CSS pixels. It does not record those pass totals, a dated acceptance result or the revision at which the supplied baseline passed. The portfolio withholds the totals pending a run record. Milestone 25.1 supplied screenshot evidence with no reported full-suite rerun. Browser scenarios are outside the automated-test total. The portfolio review did not rerun either Rostaroo suite.

### Screenshot and logo provenance

The official 1264 × 1264 PNG comes from `docs/screenshots/rostaroo_logo.png` at the reviewed commit. A committed transparent variant exists. The portfolio uses the exact approved original. All 25 lossless WebP captures came from the same commit's `docs/screenshots/premium/{desktop,mobile}/`, with unchanged bytes and filenames in `public/assets/projects/rostaroo/{desktop,mobile}/`. Desktop has 13 images, all 1586 px wide and 1100 px high except `my-availability.webp` (1290 high) and `cover-and-swaps.webp` (1550 high). All 12 mobile images are 390 × 844. The case-study header uses the desktop manager dashboard. The project card shows the corresponding mobile capture on narrow phones. The capture procedure used disposable PostgreSQL, Playwright Chromium and synthetic Banksia Café data, as documented in `docs/demo-walkthrough.md` and `scripts/capture_portfolio.py`.

### In-portfolio roster demonstration

Milestone 6 reviewed Rostaroo’s committed `4dea60403ea97b4d1ec77d66f7b124e24f829600`. The isolated portfolio model and interface are in `src/demos/rostarooRoster.ts` and `src/demos/RostarooRosterDemo.tsx`.

| Rule | Committed Rostaroo evidence |
| --- | --- |
| Week and assignment boundaries | `backend/app/api/roster_schemas.py`, `backend/app/api/availability_schemas.py` and `backend/app/models/rosters.py` use a Monday-based week and same-day minute ranges. End must be after start. Midnight at the end of a shift is 24:00. |
| Blocking conflicts | `backend/app/models/rosters.py` uses half-open ranges for the same employee and date, so adjacent assignments are valid. `backend/app/api/rosters.py` and `backend/app/services/scheduling.py` block approved time off. |
| Warnings and publication | `backend/app/services/roster_availability.py` treats ordinary unavailability and outside-hours assignments as warnings. `backend/app/api/rosters.py` requires a nonempty draft and acknowledgement when warnings are present. `frontend/src/Roster.tsx` shows the review and publication workflow. |
| Employee visibility and revisions | `backend/app/api/schedules.py` and `frontend/src/MyShifts.tsx` show only the signed-in employee’s published assignments. `backend/app/api/amendments.py` and `frontend/src/RosterAmendments.tsx` handle separate amendments to published rosters. `backend/tests/test_rosters.py` covers conflicts, warning acknowledgement, publication and personal visibility. |

Paperbark Corner Café and its staff are fictional. The sample week is 7–13 December 2026. Ada is a barista, Leo works the floor and Nia works in the kitchen. Their per-day availability and Ada’s Wednesday time off are fixed fixtures. Day keys and local minutes represent Adelaide wall-clock time without converting through the visitor’s timezone.

The demo supports adding and removing draft shifts and stops at first publication. Draft changes clear warning acknowledgement so the current roster can be reviewed. The employee selector changes whose published assignments are visible. Account permissions, concurrent edits, server-side approval, recorded amendments and award or payroll rules are outside the demo. Unsaved form inputs reset when leaving Manager preview. Reset restores the original draft, role, employee selection and form defaults. Hiding, closing, leaving the case study or refreshing discards the session.

Milestone 13 rechecked these rules against the premium source. One coverage gap for a future demo update is availability. The app distinguishes missing submissions from submitted unavailable days and supports multiple time intervals, including continuous coverage across adjacent intervals. The demo models one interval per staff member per day and has no separate missing-submission state. It also omits the premium editor’s shift edits, revision checks, publication follow-up and employee request workflows.

Component and reducer tests cover adjacent assignments, invalid times, overlaps, approved time off, warnings, publication, employee visibility, reset and reopening. The original application and tests were inspected through committed source. Headless Chrome exercised the published journey at 1440px, 390px and 320px, including keyboard input, warnings, focus and modal scrolling. The check used viewport and touch emulation, and changed native selects through their DOM events. The browser observed only static portfolio HTTP requests.

## Anivue

- Repository and revision — [public source](https://github.com/doyosogo/Anivue/tree/be63a5c0db904d683977928ee41f04b4f3079056), `be63a5c0db904d683977928ee41f04b4f3079056`. Local committed source matched the public default-branch revision.
- Scope and contribution — `README.md`, `DEMO.md` and committed history support the discovery UI, catalogue integration, URL-driven search and browser-persisted lists. The project is a frontend prototype for anime discovery. Episode playback, accounts and payments are outside the implementation.
- Catalogue and search — `src/services/anilist/client.ts` and `client.test.ts` support the typed GraphQL boundary and runtime response checks. `src/features/search/hooks/useAnimeSearch.ts`, `src/features/search/utils/searchUrlState.ts` and `searchUrlState.test.ts` support filter-aware query keys and shareable search state. `src/features/anime/pages/AnimeDetailsPage.tsx` and its tests support details and related content.
- Interface and persistence — `src/components/anime/FeaturedHero.tsx` and `src/components/common/Modal.tsx` show Framer Motion and interface controls. `src/features/my-list/store/useMyListStore.ts` and `src/features/recently-viewed/store/useRecentlyViewedStore.ts` use separate persisted stores. `src/features/trailer/utils/trailerUtils.ts` restricts supported embeds.
- Demo destination — `DEMO.md` identifies [Anivue’s live prototype](https://anivue.vercel.app/). A direct HTTPS request returned 200 with the expected prototype page title. The deployed AniList browsing flow and the sibling test suite were not run during this milestone.

The Anivue gallery uses committed deployed-prototype captures from `docs/screenshots/`. The images were visually inspected and converted to lossless WebP at their original dimensions. The screenshots show AniList catalogue imagery and browser-local title selections.

| Source filename | Portfolio asset |
| --- | --- |
| `homepage-desktop.png` | `anivue-home.webp` |
| `anime-details.png` | `anivue-details.webp` |
| `my-list.png` | `anivue-my-list.webp` |

## GymQuest

- Repository and revision — [public source](https://github.com/doyosogo/gymquest/tree/c82f581e4481b5de796d4010486d9767ef2358a2), `c82f581e4481b5de796d4010486d9767ef2358a2`. Local committed source matched the public default-branch revision.
- Scope and contribution — `README.md` and the MVP commit describe the author’s workout tracker and game-style progression. `src/pages/CreateWorkout.jsx` and `src/pages/WorkoutLog.jsx` implement building and logging workouts. `src/pages/History.jsx`, `src/pages/PersonalRecords.jsx` and `src/pages/Dashboard.jsx` support history, records, charts and progress.
- Engineering — `src/utils/storage.js` uses localStorage. `src/utils/questUtils.js` tracks weekly rewards and claims, and `src/utils/prUtils.js` tracks best weight and volume. `src/pages/Dashboard.jsx` uses Recharts and Framer Motion. The JavaScript page and utility implementations support the JavaScript association.
- Demo limits — `src/utils/exerciseApi.js` uses ExerciseDB through RapidAPI with a Vite build-time credential. No credential was read or used and no working public demo was verified. The current flow is presented from source and screenshots. Future work should start with bundled sample exercises or a separately designed service with server-side credential handling.

The GymQuest gallery uses the committed README captures in `screenshots/`, visually reviewed for identifying information and converted to lossless WebP at their original dimensions. The selected captures show the public workout builder and an anonymous dashboard.

| Source filename | Portfolio asset |
| --- | --- |
| `02.Dashboard.png` | `gymquest-dashboard.webp` |
| `03.Create.png` | `gymquest-create.webp` |

## Rip and Sleeve

Reviewed the committed source at `ebec281b0bff246811ded636d068715ae185ddb2`. The local clone’s `origin` points to the [Rip and Sleeve source repository](https://github.com/doyosogo/rip-and-sleeve).

| Claim | Reviewed source |
| --- | --- |
| Static HTML, CSS and vanilla JavaScript modules with bundled JSON | `README.md`, `index.html`, `app.js`, `data/catalog.json` and the per-set pools. The local run command serves static files over HTTP. |
| Fictional allowance, quests, pack purchases and individual or bulk reveals | `app.js` handles shop and reveal controls, `packs.js` implements pack recipes, `quests.js` tracks rewards and `storage.js` checks and updates the play balance. |
| Searchable collection, set binders and custom binders | `index.html` defines collection controls and `app.js` renders saved cards, set pages and the custom binder editor. |
| Browser persistence | `storage.js` uses IndexedDB for the wallet, owned cards and custom binders, and commits the purchase and pulls together in one transaction. |
| Responsive layouts and keyboard controls | `styles.css` adapts the layout and navigation. `index.html` and `app.js` use native dialog and button controls and move focus after reveals. |

The source README documents the Daily pulls captures. The portfolio re-encodes the committed PNGs as lossless WebP at their original dimensions. The project mark is the unchanged `assets/favicon.png` referenced in the app’s HTML.

| Source under `docs/screenshots/daily-pulls/` | Portfolio asset under `public/assets/projects/rip-and-sleeve/` |
| --- | --- |
| `01-pack-shop.png` | `pack-shop.webp` |
| `02-pack-reveal.png` | `pack-reveal.webp` |
| `03-collection.png` | `collection.webp` |
| `04-binder.png` | `set-binder.webp` |
| `05-mobile.png` | `daily-pulls-mobile.webp` |
