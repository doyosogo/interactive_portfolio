# Tools inventory

The Milestone 3 inventory included all 56 tools supplied by Victor and six additions supported by project evidence. Tool descriptions explain purpose. The detail panels add context where there is specific evidence or a user-confirmed use. Only PAWTEL and Rostaroo have case-study links.

## Basis for the supplied inventory

| Basis | Tools |
| --- | --- |
| User-confirmed general familiarity | C++, Zustand, Flask, Recharts, Phaser, MySQL, SQLite, Jenkins, GitHub CLI, nvm, Windows Subsystem for Linux, Figma, draw.io, Lucidchart, Uizard and Gamma. Zustand also appears in PAWTEL’s direct dependencies, which alone does not establish a workflow. |
| University web deployment | AWS EC2, Linux / Ubuntu, Apache, WordPress and PHP. PHP context is limited to the WordPress hosting stack. |
| University machine learning | TensorFlow and Keras, with Python. |
| Development workflow and portfolio source | Git, GitHub, Node.js, npm, Vite, OpenAI Codex, ChatGPT and macOS Terminal. The portfolio uses HTML, CSS, Vitest, React Testing Library, jsdom and ESLint. |
| Verified project implementation and checks | Python, JavaScript, TypeScript, SQL, React, React Router, TanStack Query, Tailwind CSS, FastAPI, PostgreSQL, SQLAlchemy, Alembic, Docker, Docker Compose, GitHub Actions, Pytest, Vitest, React Testing Library, ESLint, Prettier, Ruff and Mermaid. Project links are limited to the supported uses below. |

## Committed project evidence

Reviewed the READMEs and direct dependency manifests at PAWTEL `d63d519d16c9eba8656a666ba9f572fa746f2b63` and Rostaroo `4dea60403ea97b4d1ec77d66f7b124e24f829600`. See [PROJECT_EVIDENCE.md](PROJECT_EVIDENCE.md) for repository links and scope.

- **PAWTEL** — `README.md`, `frontend/package.json`, `frontend/src/app/router.tsx`, `frontend/src/app/AppProviders.tsx`, `frontend/src/features/listings/Results.tsx` and `frontend/e2e/run.mjs` cover the frontend, routing, data-fetching and browser-test tooling. `backend/pyproject.toml`, `backend/app/services/bookings.py`, `backend/alembic/versions/` and `.github/workflows/ci.yml` support the backend, migrations and CI relationships. `docs/architecture.md` contains Mermaid diagrams.
- **Rostaroo** — `README.md`, `frontend/package.json`, `frontend/src/RosterGrid.tsx`, `frontend/src/RosterGrid.test.tsx` and `frontend/src/api.ts` support frontend and testing relationships. `backend/requirements.txt`, `backend/app/api/rosters.py`, `backend/migrations/versions/`, `compose.yaml` and `.github/workflows/ci.yml` cover backend, data and delivery. `docs/architecture.md` contains a Mermaid diagram.

### Supported additions

| Tool | Verified scope and evidence |
| --- | --- |
| Psycopg | PostgreSQL adapter in the documented backend stacks, supported by PAWTEL’s `backend/pyproject.toml` and Rostaroo’s `backend/requirements.txt` and `backend/app/db/config.py`. |
| Uvicorn | Local ASGI server in both projects’ `README.md` setup commands and direct backend dependency manifests. |
| Vercel | PAWTEL’s static, synthetic frontend showcase only. See `README.md` and `frontend/vercel.json`. |
| Stripe | PAWTEL’s sandbox checkout and webhook flow. See `README.md`, `backend/app/payments/gateway.py` and `backend/pyproject.toml`. |
| Cloudinary | PAWTEL’s implemented listing media integration. Hosted provider acceptance remains open. See `README.md`, `backend/app/media/provider.py` and `backend/pyproject.toml`. |
| Playwright | PAWTEL browser tests for the full-stack flow and static showcase. See `frontend/package.json`, `frontend/playwright.config.ts` and `frontend/playwright.showcase.config.ts`. |

Jenkins has no project association. Planned hosting and transitive dependencies were excluded. The sibling applications were reviewed through committed files.

## Milestone 4 expansion

The Milestone 3 baseline above is retained as an audit record. Anivue and GymQuest add evidence for React, React Router, Tailwind CSS, Git/GitHub, Node.js, npm, Vite and ESLint. GymQuest additionally supports JavaScript and Recharts. Anivue additionally supports TypeScript, Zustand, TanStack Query, Vercel, Vitest, React Testing Library, jsdom and Prettier. HTML and CSS associations are scoped to the reviewed interface source.

| New catalogue entry | Verified use |
| --- | --- |
| GraphQL and AniList API | Anivue’s query and response boundary in `src/services/anilist/client.ts` and search hook in `src/features/search/hooks/useAnimeSearch.ts`. |
| Framer Motion and Lucide React | Anivue’s `src/components/anime/FeaturedHero.tsx` and `src/components/common/Modal.tsx` use both. GymQuest’s `src/pages/Dashboard.jsx` supports Framer Motion. GymQuest’s declared Lucide dependency was not linked to a project workflow. |
| localStorage | Anivue’s `src/features/my-list/store/useMyListStore.ts` and GymQuest’s `src/utils/storage.js`. |
| ExerciseDB via RapidAPI | GymQuest’s `src/utils/exerciseApi.js` calls the exercise catalogue. Local setup requires a credential and a public demo was not verified. |

Review revisions and detailed source paths are recorded in [PROJECT_EVIDENCE.md](PROJECT_EVIDENCE.md). The catalogue derives its count from available records.

## Milestone 13 Rostaroo review

The premium revision `5a0f73c3228f5c31f4c7261cbd062b5e88cf3e88` confirms React, TypeScript, Vite, CSS and Tailwind usage in the frontend. `frontend/src/api.ts` and `backend/app/api/` support the REST API entry. The Python/FastAPI backend uses SQLAlchemy, Alembic and PostgreSQL 17, with Docker Compose for local database setup. Git history, GitHub and `.github/workflows/ci.yml` support delivery associations. The CI workflow and test files support npm, Vitest, Pytest, ESLint, Prettier and Ruff. `scripts/capture_portfolio.py` and `docs/demo-walkthrough.md` support Playwright for real Chromium workflow checks and captures. `README.md` documents full and production-only `npm audit` checks. The review found no committed Gitleaks or Jenkins workflow evidence for Rostaroo. See [project evidence](PROJECT_EVIDENCE.md#rostaroo).
