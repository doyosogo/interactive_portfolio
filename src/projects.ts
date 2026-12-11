import type { ProjectDemoId } from './demos/ProjectDemo'
import { rostarooLogo, rostarooMobilePreview, rostarooPreview, type Screenshot } from './rostarooCaptures'

export const skills = {
  react: 'React',
  typescript: 'TypeScript',
  javascript: 'JavaScript',
  python: 'Python',
  fastapi: 'FastAPI',
  postgresql: 'PostgreSQL',
  sql: 'SQL',
  git: 'Git/GitHub',
  docker: 'Docker',
  interfaceDesign: 'Interface design',
  css: 'CSS',
  rest: 'REST APIs',
  migrations: 'Database migrations',
  testing: 'Automated testing',
} as const

export type SkillId = keyof typeof skills

type ProjectRecord = {
  id: string
  additional?: true
  name: string
  description: string
  status: string
  headline?: string
  validation?: string
  printEngineering?: string
  overview: string
  contribution?: string
  functionality: readonly string[]
  engineering: readonly string[]
  stack: readonly string[]
  evidence: Partial<Record<SkillId, string>>
  galleryContext: string
  screenshots: readonly Screenshot[]
  cardLogo?: Pick<Screenshot, 'path' | 'width' | 'height'>
  mobileScreenshot?: Screenshot
  source: string
  demo?: ProjectDemoId
  showcase?: { url: string; description: string; label?: string }
}

export const projectHash = (project: Project) => `#project-${project.id}`

const projectRegistry = [
  {
    id: 'pawtel',
    demo: 'pawtel-booking',
    name: 'PAWTEL',
    cardLogo: { path: 'assets/projects/pawtel-paw-mark.svg', width: 24, height: 24 },
    description: 'A pet-boarding marketplace for dog and cat owners and hosts.',
    status: 'Portfolio MVP with a live frontend showcase.',
    overview: 'Pet owners need a way to find a suitable stay and request dates. Hosts need to manage listings and decide which requests they can accept. I built PAWTEL’s search and booking interface, the booking API and the database rules that support that exchange.',
    functionality: [
      'Owners can search by location, dates and pet type, manage pet profiles, and request or cancel a stay.',
      'Hosts can draft, publish and archive listings and accept or decline booking requests from an inbox.',
      'The full-stack project includes a Stripe sandbox checkout. The public showcase lets visitors try the request and acceptance flow with fictional data and a disabled payment preview.',
    ],
    engineering: [
      'An availability search is advisory. When a host accepts, the API locks the listing and checks capacity again inside the transaction, so two competing acceptances cannot claim the last place.',
      'The server calculates and saves the AUD price breakdown. In the sandbox payment flow, a verified Stripe webhook drives confirmation.',
      'The React interface shares a typed request boundary. The public showcase uses a resettable in-memory adapter, while the full-stack build sends requests to FastAPI. The full-stack version is available to run locally.',
    ],
    stack: ['React / TypeScript', 'FastAPI / Python', 'PostgreSQL'],
    evidence: {
      react: 'The same React search, listing and booking views serve the full-stack application and the synthetic showcase.',
      typescript: 'Typed booking responses distinguish requests, bookings awaiting payment and other booking states in the UI.',
      javascript: 'A Node.js runner coordinates the local end-to-end test setup and launches the Playwright suite.',
      python: 'The booking service validates requests, calculates prices and handles booking transitions.',
      fastapi: 'Booking endpoints handle owner requests and host decisions through separate routes.',
      postgresql: 'Listing row locks serialise competing booking acceptances before the API rechecks capacity.',
      sql: 'SQLAlchemy builds a PostgreSQL window query for peak pet occupancy across the requested dates.',
      git: 'GitHub Actions runs frontend, PostgreSQL integration and browser checks against committed changes.',
      docker: 'GitHub Actions starts disposable PostgreSQL service containers for integration and end-to-end tests.',
      interfaceDesign: 'Search filters and the stay page surface species, capacity, price and availability before a request.',
    },
    galleryContext: 'Captured in the live frontend showcase with fictional stays and simulated actions.',
    screenshots: [
      { path: 'assets/projects/pawtel-home.png', width: 1440, height: 1180, alt: 'PAWTEL marketplace homepage with location, date and pet filters above sample stays', caption: 'Marketplace search' },
      { path: 'assets/projects/pawtel-listing.png', width: 1440, height: 1719, alt: 'Fictional Glenelg listing with a gallery, accepted pets, nightly rate and availability form', caption: 'Stay details and availability' },
      { path: 'assets/projects/pawtel-host-dashboard.png', width: 1440, height: 1100, alt: 'Sample host workspace with published listing counts and a booking inbox with one pending request', caption: 'Host workspace' },
    ],
    source: 'https://github.com/doyosogo/Pawtel',
    showcase: { url: 'https://pawtel-ashen.vercel.app/', description: 'Browse fictional stays and switch between owner and host roles. The browser-only showcase simulates actions with resettable data and takes no real bookings or payments.' },
  },
  {
    id: 'rostaroo',
    demo: 'rostaroo-roster',
    name: 'Rostaroo',
    cardLogo: rostarooLogo,
    mobileScreenshot: rostarooMobilePreview,
    headline: 'Smarter staff scheduling for Australian hospitality',
    printEngineering: 'FastAPI scopes roster access by role and organisation. PostgreSQL blocks overlapping shifts, and a revision check catches stale approvals. An approved swap saves both assignments and their history in one transaction.',
    validation: 'Vitest covers frontend behaviour, and Pytest exercises the API against PostgreSQL. Separate browser scenarios and a responsive QA checklist cover real-browser workflows.',
    description: 'Smarter staff scheduling for Australian hospitality.',
    status: 'Completed full-stack portfolio MVP.',
    overview: 'Rostaroo helps Australian hospitality teams make a weekly roster, share it with staff and manage changes after publication. I built the React and TypeScript workspace and the FastAPI and PostgreSQL workflows behind it.',
    functionality: [
      'Weekly rostering. Managers draft shifts in a staff-by-day grid, review availability warnings, publish the week and record controlled amendments.',
      'Team and onboarding. Owners and managers invite staff according to their role. Self-service onboarding supports one organisation per account.',
      'Availability and time off. Staff submit recurring availability and full-day time-off requests. Managers can review both while planning the roster.',
      'Cover and swaps. Staff propose cover or a same-week swap. A colleague must consent before a manager can approve the request.',
      'Personal schedules. Employees can browse their published shifts as a list or calendar and follow the status of their own requests.',
    ],
    engineering: [
      'FastAPI enforces roles and organisation membership on the server. Employees see their own published assignments and personal request history.',
      'PostgreSQL excludes overlapping assignments. The scheduling service coordinates writes with time-off approval through membership locks. Ordinary availability conflicts prompt a warning for review.',
      'Publication can reject a stale reviewed draft timestamp. Amendments and shift-change approvals check the roster revision so a stale review cannot overwrite a newer decision.',
      'An approved cover or swap commits the new assignments and recorded before-and-after history in one transaction. History remains available when a shift is removed.',
      'Alembic versions the schema. Docker Compose provides PostgreSQL 17 locally, and CI migrates a fresh PostgreSQL database and checks for schema drift.',
      'The premium React redesign uses a shared typed REST client. Scheduling and permission rules stay in FastAPI and PostgreSQL.',
    ],
    stack: ['React / TypeScript', 'FastAPI / Python', 'PostgreSQL'],
    evidence: {
      react: 'Manager and employee views share workspace navigation, while the roster grid exposes drafting and amendment actions.',
      typescript: 'The shared API client defines roster, availability and request contracts for the React views.',
      python: 'Scheduling services check availability and approved time off when assignments change.',
      fastapi: 'Route dependencies check organisation membership and role before exposing scheduling operations.',
      postgresql: 'An exclusion constraint protects employee assignments from overlaps, and transactions preserve swap integrity.',
      sql: 'SQLAlchemy queries scope data to a membership, and composite foreign keys protect organisation boundaries.',
      git: 'Git tracks the premium redesign, and GitHub Actions runs frontend checks and migrates the PostgreSQL test database.',
      docker: 'Docker Compose provides the local PostgreSQL 17 service for development and the synthetic walkthrough.',
      interfaceDesign: 'A manager grid and a mobile personal rota support different scheduling tasks.',
      css: 'Workspace styles adapt roster controls and navigation from desktop to narrow mobile screens.',
      rest: 'The shared client calls scoped REST endpoints for drafts, publication, schedules and shift-change decisions.',
      migrations: 'Alembic versions database constraints and the approval and amendment history tables.',
      testing: 'Vitest exercises frontend behaviour. Pytest checks API workflows against PostgreSQL, with a separate real-browser walkthrough.',
    },
    galleryContext: 'Premium application captures from a local workspace seeded with fictional Banksia Café data.',
    screenshots: [rostarooPreview],
    source: 'https://github.com/doyosogo/rostaroo',
  },
  {
    id: 'rip-and-sleeve',
    name: 'Rip and Sleeve',
    description: 'An unofficial Pokémon pack-opening simulator and card collection for the browser.',
    status: 'Live demo',
    overview: 'Browse vintage and modern boosters, spend fictional play funds and see what each pack contains. Saved pulls build up a searchable collection and can be arranged in binders.',
    functionality: [
      'Filter the pack shop by era or search by set name. Claim a daily allowance and earn quest rewards in simulated funds.',
      'Reveal pulls one card at a time or all at once, then inspect individual cards.',
      'Search and filter owned cards, browse automatic nine-pocket set binders, or create a custom binder with cards from different sets.',
    ],
    engineering: [
      'The static app uses HTML, CSS and vanilla JavaScript modules. A bundled JSON catalogue supplies the pack shelf, with separate card pools for individual sets.',
      'An IndexedDB transaction checks the simulated balance, deducts the pack price and saves pulled cards together. The wallet, collection and custom binders persist in the current browser profile for the site.',
      'Responsive CSS adapts the shop, binder and navigation to narrow screens. Pack reveals use native buttons in a dialog, with focus moved to the next action after a reveal.',
    ],
    stack: ['HTML / CSS', 'Vanilla JavaScript', 'IndexedDB'],
    evidence: {
      javascript: 'JavaScript modules handle pack selection, card reveals, quests and browser saves.',
      css: 'Media queries adapt shop, binder and navigation layouts for narrow screens.',
      interfaceDesign: 'The reveal dialog supports flipping individual cards or revealing the full pack, and the collection uses a familiar nine-pocket binder layout.',
    },
    galleryContext: 'Application captures from the repository’s Daily pulls walkthrough, using fictional play funds.',
    cardLogo: { path: 'assets/projects/rip-and-sleeve/rip-and-sleeve-mark.png', width: 64, height: 64 },
    mobileScreenshot: {
      path: 'assets/projects/rip-and-sleeve/daily-pulls-mobile.webp', width: 390, height: 844,
      alt: 'Daily pulls quest progress above the pack shelf filters and mobile navigation', caption: 'Daily pulls on mobile',
    },
    screenshots: [
      { path: 'assets/projects/rip-and-sleeve/pack-shop.webp', width: 1440, height: 1340, alt: 'Daily allowance and quest progress above the pack shelf and its filters', caption: 'Pack shop and Daily pulls' },
      { path: 'assets/projects/rip-and-sleeve/pack-reveal.webp', width: 1440, height: 900, alt: 'Paldean Fates reveal dialog with a Pineco pull beside the next face-down card', caption: 'Pack reveal' },
      { path: 'assets/projects/rip-and-sleeve/collection.webp', width: 1440, height: 1060, alt: 'Collection view with search and filters above eleven saved cards', caption: 'Saved collection' },
      { path: 'assets/projects/rip-and-sleeve/set-binder.webp', width: 1440, height: 1387, alt: 'Paldean Fates set binder with nine filled pockets and page controls', caption: 'Nine-pocket set binder' },
    ],
    source: 'https://github.com/doyosogo/rip-and-sleeve',
    showcase: { url: 'https://ripnsleeve.vercel.app/', label: 'Live demo', description: 'Open a booster with simulated play funds and build a collection saved in your browser.' },
  },
  {
    id: 'anivue',
    additional: true,
    name: 'Anivue',
    description: 'An anime discovery prototype powered by the public AniList catalogue.',
    status: 'Live frontend prototype.',
    overview: 'Anivue gives anime fans a place to discover titles, look up details and keep a personal list in the current browser.',
    contribution: 'I built the discovery and details interface, connected it to AniList, and implemented shareable search filters and browser-persisted lists.',
    functionality: [
      'Browse trending, popular and seasonal titles, then open details for synopses, characters and recommendations.',
      'Search by title and refine results by genre, format, release status, season or year.',
      'Save titles to My List, revisit recently viewed titles and watch supported official trailers. The prototype has no episode playback, accounts or payments.',
    ],
    engineering: [
      'A typed GraphQL client checks AniList responses at the API boundary. TanStack Query caches catalogue requests using keys that account for the active search filters.',
      'Search state is encoded in the URL so a filtered view can be shared or revisited. Zustand persists My List and recently viewed items separately in browser storage.',
    ],
    stack: ['React / TypeScript', 'AniList GraphQL', 'TanStack Query / Zustand'],
    evidence: {
      react: 'Reusable cards, catalogue rows and modal components serve the homepage and discovery routes.',
      typescript: 'The AniList client checks incoming data and exposes typed catalogue results to the UI.',
      git: 'The committed history tracks the progression from application implementation to the public showcase and screenshots.',
      interfaceDesign: 'Catalogue rows, responsive search and distinct loading, empty and error states support discovery.',
    },
    galleryContext: 'Repository captures from the deployed prototype, showing catalogue artwork and metadata supplied by AniList.',
    screenshots: [
      { path: 'assets/projects/anivue-home.webp', width: 1150, height: 1574, alt: 'Anivue homepage with a featured title above the trending anime row', caption: 'Featured and trending titles' },
      { path: 'assets/projects/anivue-details.webp', width: 1136, height: 1570, alt: 'Anime detail page with release metadata, synopsis, character cards and recommendations', caption: 'Anime details' },
      { path: 'assets/projects/anivue-my-list.webp', width: 2376, height: 1568, alt: 'My List with four locally saved anime titles and sorting controls', caption: 'Browser-persisted My List' },
    ],
    source: 'https://github.com/doyosogo/Anivue',
    showcase: { url: 'https://anivue.vercel.app/', label: 'Live prototype', description: 'Browse the public AniList catalogue, try a filtered search and save a title in this browser.' },
  },
  {
    id: 'gymquest',
    additional: true,
    name: 'GymQuest',
    description: 'A fitness tracker that turns logged workouts into quests and XP.',
    status: 'Browser-based MVP with repository screenshots.',
    overview: 'GymQuest is for people who want to record their training and see progress through game-style milestones.',
    contribution: 'I built the workout planner and log, the progression rules, and the dashboard for reviewing training history and personal records.',
    functionality: [
      'Build a workout plan from exercise search and log sets, reps and weight.',
      'Earn XP for completed workouts, track streaks and claim a weekly quest reward after meeting its target.',
      'Review workout history, best weight and volume per exercise, and charts for recent XP and training volume.',
    ],
    engineering: [
      'Workouts and progress stay in localStorage. Completing a workout calculates volume from the logged sets, reps and weight, then updates XP, history and records.',
      'Weekly reward claims are tracked by week in the same browser. The exercise search integration currently needs a RapidAPI credential supplied to the frontend during setup.',
    ],
    stack: ['React / JavaScript', 'Recharts / Framer Motion', 'localStorage'],
    evidence: {
      react: 'React pages organise workout creation, logging, records and the progression dashboard.',
      javascript: 'JavaScript utilities calculate weekly quest rewards and compare logged results with previous personal records.',
      git: 'The initial MVP commit captures the implementation and its documented screenshots together.',
      interfaceDesign: 'The dashboard places weekly quest progress, streaks and training charts alongside the workout workflows.',
    },
    galleryContext: 'Repository captures showing the workout builder and progress dashboard.',
    screenshots: [
      { path: 'assets/projects/gymquest-dashboard.webp', width: 804, height: 1566, alt: 'GymQuest dashboard with XP and level, a weekly training quest and bar charts for XP and training volume', caption: 'Quest progress and training charts' },
      { path: 'assets/projects/gymquest-create.webp', width: 2876, height: 1566, alt: 'Workout builder with inputs for the workout name and exercise search', caption: 'Workout builder' },
    ],
    source: 'https://github.com/doyosogo/gymquest',
  },
] as const satisfies readonly ProjectRecord[]

export type ProjectId = (typeof projectRegistry)[number]['id']
export type Project = ProjectRecord & { id: ProjectId }
export const projects: readonly Project[] = projectRegistry
