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
