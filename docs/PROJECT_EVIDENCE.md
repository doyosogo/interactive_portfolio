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

## Rostaroo

- Repository and revision — [public source](https://github.com/doyosogo/rostaroo/tree/4dea60403ea97b4d1ec77d66f7b124e24f829600), `4dea60403ea97b4d1ec77d66f7b124e24f829600`.
- Scope and contribution — `README.md`, `docs/architecture.md`, `docs/workflows.md` and committed history describe a full-stack project for Adelaide hospitality teams and the manager and employee workflows.
- React, TypeScript and interface design — `frontend/src/RosterGrid.tsx`, `frontend/src/RosterGrid.test.tsx`, `frontend/src/MyShifts.tsx`, `frontend/src/Availability.tsx` and `frontend/src/api.ts` support manager grid editing, the personal rota and typed state and API contracts.
- Python, FastAPI, PostgreSQL and SQL — `backend/app/api/invitations.py`, `backend/app/api/rosters.py`, `backend/app/api/time_off.py`, `backend/app/api/amendments.py`, `backend/app/api/shift_changes.py` and `backend/app/services/scheduling.py` support invitations, publication, approvals, history and conflict handling. `backend/migrations/versions/0004_draft_rosters.py` defines the relational and exclusion constraints. `backend/tests/test_rosters.py` covers conflicts, publication and shift changes.
- Git/GitHub and Docker — `.github/workflows/ci.yml` defines frontend, backend and migration checks. `compose.yaml` defines the local PostgreSQL 17 service for development and the walkthrough.
- Hosting and limits — `docs/demo-walkthrough.md` documents a local synthetic walkthrough. No public demo destination was verified. Payroll, award interpretation, notifications and production operation remain outside the demonstrated scope. Account verification, recovery and rate limiting remain open. JavaScript is only linked to PAWTEL because the reviewed Rostaroo interface and API client are TypeScript.

### Screenshot provenance

The files below were copied unchanged from the reviewed commit’s `docs/screenshots/` into `public/assets/projects/` with a `rostaroo-` prefix. `docs/demo-walkthrough.md` and `scripts/capture_portfolio.py` describe the disposable capture setup. Visual inspection confirmed the fictional Banksia Café workspace and reserved example-domain identities.

| Source filename | Shown in portfolio |
| --- | --- |
| `weekly-roster.webp` | Manager’s weekly roster |
| `shift-changes.webp` | Cover request review |
| `employee-mobile-rota.webp` | Employee rota on mobile |

Recheck public URLs and project scope before release. No screenshot gaps block these case studies. The gallery images illustrate application interfaces and synthetic scenarios. Transactional behaviour is supported by source and test evidence.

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
