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
} as const

export type SkillId = keyof typeof skills

type Screenshot = {
  path: string
  width: number
  height: number
  alt: string
  caption: string
}

export type Project = {
  id: 'pawtel' | 'rostaroo'
  name: string
  description: string
  status: string
  overview: string
  functionality: readonly string[]
  engineering: readonly string[]
  stack: readonly string[]
  evidence: Partial<Record<SkillId, string>>
  galleryContext: string
  screenshots: readonly Screenshot[]
  source: string
  showcase?: { url: string; description: string }
}

export const projectHash = (project: Project) => `#project-${project.id}`

export const projects: readonly Project[] = [
  {
    id: 'pawtel',
    name: 'PAWTEL',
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
    name: 'Rostaroo',
    description: 'Weekly staff rostering for Adelaide cafés and restaurants.',
    status: 'Full-stack portfolio project with a local demo.',
    overview: 'Hospitality managers need to turn staff availability into a roster, and employees need to see their shifts and request changes. I built Rostaroo’s manager roster grid, mobile employee views and the backend workflows for publishing a week and reviewing changes.',
    functionality: [
      'Owners and managers can invite team members and draft weekly rosters with availability warnings and approved time off in view.',
      'Employees can maintain weekly availability, see their own published shifts and request full-day time off.',
      'After publication, managers can make recorded amendments or review cover and same-week swap requests once the colleague consents.',
    ],
    engineering: [
      'A PostgreSQL exclusion constraint blocks overlapping shifts for one employee. Scheduling writes and time-off approval lock the relevant membership rows to coordinate concurrent changes.',
      'Publication checks that the draft still matches the one the manager reviewed. The API rejects stale shift-change requests, and an approved swap saves both assignment changes and their history in one transaction.',
      'The manager view uses a staff-by-day grid. The employee view puts the next shift and personal rota within easy reach on a phone.',
    ],
    stack: ['React / TypeScript', 'FastAPI / Python', 'PostgreSQL'],
    evidence: {
      react: 'The roster grid handles team filtering and cell editing, while published cells expose amendment and history actions.',
      typescript: 'The shared API client defines roster details, shifts and availability warnings for the editor.',
      python: 'Scheduling services check availability and time off when assignments change.',
      fastapi: 'Roster routes separate manager drafting and publication from personal published shifts.',
      postgresql: 'A database exclusion constraint protects employee assignments from overlapping shifts.',
      sql: 'The Alembic roster migration defines relational constraints linking shifts to organisation members.',
      git: 'GitHub Actions runs frontend checks and exercises migrations and API tests against PostgreSQL.',
      docker: 'Docker Compose defines the local PostgreSQL service used for development and the synthetic walkthrough.',
      interfaceDesign: 'A desktop staff-by-day grid and a mobile personal rota give managers and employees views shaped around their tasks.',
    },
    galleryContext: 'Captured from a local instance using the fictional Banksia Café team.',
    screenshots: [
      { path: 'assets/projects/rostaroo-weekly-roster.webp', width: 1440, height: 900, alt: 'Published weekly roster with employee rows, shifts and availability across seven days', caption: 'Manager’s weekly roster' },
      { path: 'assets/projects/rostaroo-shift-changes.webp', width: 1440, height: 900, alt: 'Manager review of a cover request comparing the original and proposed assignments and showing an availability warning', caption: 'Cover request review' },
      { path: 'assets/projects/rostaroo-employee-mobile-rota.webp', width: 390, height: 844, alt: 'Mobile employee rota showing the next published shift, weekly hours and bottom navigation', caption: 'Employee rota on mobile' },
    ],
    source: 'https://github.com/doyosogo/rostaroo',
  },
]
