import type { Project } from './projects'

export const toolCategories = {
  languages: 'Languages and web fundamentals',
  frameworks: 'Frameworks and application libraries',
  data: 'Databases and data tools',
  delivery: 'Cloud, delivery and web hosting',
  workflow: 'Development workflow',
  quality: 'Testing and code quality',
  design: 'Design and documentation',
} as const

export type ToolCategory = keyof typeof toolCategories

type Tool = {
  id: string
  name: string
  category: ToolCategory
  description: string
  context?: string
  aliases?: readonly string[]
  projects?: readonly Project['id'][]
}

export const tools: readonly Tool[] = [
  { id: 'python', name: 'Python 3', category: 'languages', aliases: ['Python'], description: 'A general-purpose programming language.', context: 'I use Python for the PAWTEL and Rostaroo APIs and used it in university machine-learning work.', projects: ['pawtel', 'rostaroo'] },
  { id: 'javascript', name: 'JavaScript', category: 'languages', aliases: ['JS'], description: 'The scripting language of the web, also used on servers and for tooling.', context: 'I used it for PAWTEL’s Node.js browser-test runner.', projects: ['pawtel'] },
  { id: 'typescript', name: 'TypeScript', category: 'languages', aliases: ['TS'], description: 'JavaScript with static types.', context: 'I use it to describe frontend data and API contracts in both applications.', projects: ['pawtel', 'rostaroo'] },
  { id: 'cpp', name: 'C++', category: 'languages', aliases: ['CPP', 'C plus plus'], description: 'A compiled language with direct control over memory and performance.' },
  { id: 'html', name: 'HTML5', category: 'languages', aliases: ['HTML'], description: 'The markup language for structuring web pages.', context: 'I use semantic HTML in this portfolio for navigation, forms and dialogs.' },
  { id: 'css', name: 'CSS3', category: 'languages', aliases: ['CSS'], description: 'The styling language for layout, typography and responsive web design.', context: 'I use custom CSS for the pixel-window styling and responsive layouts in this portfolio.' },
  { id: 'sql', name: 'SQL', category: 'languages', description: 'A language for querying and managing relational data.', context: 'I work with SQL through SQLAlchemy queries and database constraints for bookings and rosters.', projects: ['pawtel', 'rostaroo'] },

  { id: 'react', name: 'React', category: 'frameworks', aliases: ['React.js'], description: 'A library for building interfaces from components.', context: 'I use it for the booking views in PAWTEL and the roster grid in Rostaroo.', projects: ['pawtel', 'rostaroo'] },
  { id: 'react-router', name: 'React Router', category: 'frameworks', description: 'A React library for matching URLs to application views.', context: 'It connects PAWTEL’s search, listing and account pages to their routes.', projects: ['pawtel'] },
  { id: 'zustand', name: 'Zustand', category: 'frameworks', description: 'A lightweight state management library for React.' },
  { id: 'tanstack-query', name: 'TanStack Query', category: 'frameworks', aliases: ['React Query'], description: 'A library for fetching, caching and updating server data.', context: 'I use it to load listing and booking data in PAWTEL.', projects: ['pawtel'] },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'frameworks', description: 'A CSS framework built around small utility classes.', context: 'I use it to style PAWTEL and Rostaroo’s responsive interfaces.', projects: ['pawtel', 'rostaroo'] },
  { id: 'fastapi', name: 'FastAPI', category: 'frameworks', description: 'A Python framework for building HTTP APIs.', context: 'I use it for PAWTEL’s booking endpoints and Rostaroo’s roster endpoints.', projects: ['pawtel', 'rostaroo'] },
  { id: 'flask', name: 'Flask', category: 'frameworks', description: 'A lightweight Python framework for web applications.' },
  { id: 'recharts', name: 'Recharts', category: 'frameworks', description: 'A charting library with reusable React components.' },
  { id: 'phaser', name: 'Phaser', category: 'frameworks', description: 'A JavaScript framework for building 2D browser games.' },

  { id: 'postgresql', name: 'PostgreSQL', category: 'data', aliases: ['Postgres', 'pgsql'], description: 'An open-source relational database.', context: 'I use row locks for booking capacity in PAWTEL and database constraints for overlapping shifts in Rostaroo.', projects: ['pawtel', 'rostaroo'] },
  { id: 'mysql', name: 'MySQL', category: 'data', description: 'An open-source relational database server.' },
  { id: 'sqlite', name: 'SQLite', category: 'data', description: 'An embedded relational database stored in a file.' },
  { id: 'sqlalchemy', name: 'SQLAlchemy', category: 'data', description: 'A Python SQL toolkit and object-relational mapper.', context: 'I use it to model relational data and compose queries in both backends.', projects: ['pawtel', 'rostaroo'] },
  { id: 'alembic', name: 'Alembic', category: 'data', description: 'A database migration tool for SQLAlchemy projects.', context: 'I use it to version database schema changes in both backends.', projects: ['pawtel', 'rostaroo'] },
  { id: 'tensorflow', name: 'TensorFlow', category: 'data', description: 'A framework for building and training machine-learning models.', context: 'I used it in university machine-learning work.' },
  { id: 'keras', name: 'Keras', category: 'data', description: 'A high-level API for building and training neural networks.', context: 'I used it alongside TensorFlow in university machine-learning work.' },
  { id: 'psycopg', name: 'Psycopg', category: 'data', description: 'A PostgreSQL adapter for Python.', context: 'It connects the Python backends for PAWTEL and Rostaroo to PostgreSQL.', projects: ['pawtel', 'rostaroo'] },

  { id: 'aws-ec2', name: 'AWS EC2', category: 'delivery', aliases: ['Amazon Web Services', 'Amazon EC2'], description: 'A service for running virtual machines on AWS.', context: 'I used EC2 in university web deployment work.' },
  { id: 'jenkins', name: 'Jenkins', category: 'delivery', description: 'An automation server for continuous integration and delivery.' },
  { id: 'docker', name: 'Docker', category: 'delivery', description: 'A platform for packaging and running software in containers.', context: 'I use PostgreSQL containers for PAWTEL’s CI checks and Rostaroo’s local development.', projects: ['pawtel', 'rostaroo'] },
  { id: 'docker-compose', name: 'Docker Compose', category: 'delivery', description: 'A tool for defining and running container services together.', context: 'I use it to define Rostaroo’s local PostgreSQL service.', projects: ['rostaroo'] },
  { id: 'github-actions', name: 'GitHub Actions', category: 'delivery', aliases: ['CI'], description: 'GitHub’s automation platform for workflows such as running tests.', context: 'I use it to run frontend, backend and database checks for both projects.', projects: ['pawtel', 'rostaroo'] },
  { id: 'linux-ubuntu', name: 'Linux / Ubuntu', category: 'delivery', description: 'Ubuntu is a Linux distribution used on desktops and servers.', context: 'I used Ubuntu in university web deployment work.' },
  { id: 'apache', name: 'Apache', category: 'delivery', aliases: ['Apache HTTP Server', 'httpd'], description: 'A web server that serves sites over HTTP.', context: 'I used it in the WordPress hosting stack for university deployment work.' },
  { id: 'wordpress', name: 'WordPress', category: 'delivery', aliases: ['WP'], description: 'A content management system for publishing websites.', context: 'I deployed it as part of university coursework.' },
  { id: 'php', name: 'PHP', category: 'delivery', description: 'The server-side language that powers WordPress.', context: 'My experience here is with PHP as part of the university WordPress hosting stack.' },
  { id: 'uvicorn', name: 'Uvicorn', category: 'delivery', description: 'An ASGI server that runs Python web applications.', context: 'I use it to serve the FastAPI backends locally.', projects: ['pawtel', 'rostaroo'] },
  { id: 'vercel', name: 'Vercel', category: 'delivery', description: 'A hosting platform for web applications and static sites.', context: 'It hosts PAWTEL’s browser-only frontend showcase with synthetic data.', projects: ['pawtel'] },
  { id: 'stripe', name: 'Stripe', category: 'delivery', description: 'A platform for integrating online checkout and payments.', context: 'I integrated sandbox checkout and webhook handling in PAWTEL’s full-stack project.', projects: ['pawtel'] },
  { id: 'cloudinary', name: 'Cloudinary', category: 'delivery', description: 'A service for storing and delivering images and other media.', context: 'I built a listing image integration in PAWTEL. Hosted provider acceptance remains open.', projects: ['pawtel'] },

  { id: 'git', name: 'Git', category: 'workflow', description: 'A version control system that tracks changes to files.', context: 'I use it to version my project work.' },
  { id: 'github', name: 'GitHub', category: 'workflow', description: 'A platform for hosting Git repositories and collaborating on changes.', context: 'I use it to share the PAWTEL and Rostaroo source repositories.', projects: ['pawtel', 'rostaroo'] },
  { id: 'github-cli', name: 'GitHub CLI', category: 'workflow', aliases: ['gh'], description: 'A command-line tool for working with GitHub repositories and pull requests.' },
  { id: 'nodejs', name: 'Node.js', category: 'workflow', aliases: ['Node', 'NodeJS'], description: 'A JavaScript runtime for running scripts and applications outside the browser.', context: 'I use it to run Vite, frontend tests and PAWTEL’s browser-test runner.', projects: ['pawtel', 'rostaroo'] },
  { id: 'npm', name: 'npm', category: 'workflow', description: 'A package manager and script runner for JavaScript projects.', context: 'I use it for reproducible installs and frontend build and test scripts.', projects: ['pawtel', 'rostaroo'] },
  { id: 'vite', name: 'Vite', category: 'workflow', description: 'A frontend development server and build tool.', context: 'I use it to serve and build this portfolio and both featured frontends.', projects: ['pawtel', 'rostaroo'] },
  { id: 'nvm', name: 'nvm', category: 'workflow', aliases: ['Node Version Manager'], description: 'A command-line manager for installing and switching Node.js versions.' },
  { id: 'codex', name: 'OpenAI Codex', category: 'workflow', description: 'An AI coding agent that works with source files and development tools.', context: 'I use Codex in my AI-assisted development workflow.' },
  { id: 'chatgpt', name: 'ChatGPT', category: 'workflow', aliases: ['OpenAI ChatGPT'], description: 'A conversational AI assistant.', context: 'I use ChatGPT in my AI-assisted development workflow.' },
  { id: 'terminal', name: 'macOS Terminal', category: 'workflow', description: 'The macOS app for running commands in a shell.', context: 'I use it to run Git, development servers and project checks.' },
  { id: 'wsl', name: 'Windows Subsystem for Linux (WSL)', category: 'workflow', description: 'A way to run a Linux environment and command-line tools on Windows.' },

  { id: 'pytest', name: 'Pytest', category: 'quality', description: 'A Python test framework with fixtures and parametrised tests.', context: 'I use it to check API behaviour and PostgreSQL-backed workflows.', projects: ['pawtel', 'rostaroo'] },
  { id: 'vitest', name: 'Vitest', category: 'quality', description: 'A test runner for JavaScript and TypeScript projects.', context: 'I use it for frontend tests in both featured projects and this portfolio.', projects: ['pawtel', 'rostaroo'] },
  { id: 'react-testing-library', name: 'React Testing Library', category: 'quality', aliases: ['RTL', 'Testing Library'], description: 'A library for testing React interfaces through their rendered behaviour.', context: 'I use it for tests such as Rostaroo’s roster grid and this portfolio’s filters.', projects: ['rostaroo'] },
  { id: 'jsdom', name: 'jsdom', category: 'quality', description: 'A JavaScript implementation of web document APIs for use outside a browser.', context: 'It provides a document environment for this portfolio’s component tests.' },
  { id: 'eslint', name: 'ESLint', category: 'quality', description: 'A linter for JavaScript and TypeScript.', context: 'I use it to check frontend code in the featured projects and this portfolio.', projects: ['pawtel', 'rostaroo'] },
  { id: 'prettier', name: 'Prettier', category: 'quality', description: 'An automatic formatter for source code.', context: 'I use it for consistent formatting in PAWTEL and Rostaroo’s frontend checks.', projects: ['pawtel', 'rostaroo'] },
  { id: 'ruff', name: 'Ruff', category: 'quality', description: 'A Python linter and formatter.', context: 'I use it in the backend quality checks for both projects.', projects: ['pawtel', 'rostaroo'] },
  { id: 'playwright', name: 'Playwright', category: 'quality', description: 'A tool for automating and testing real browsers.', context: 'I use it to test PAWTEL’s synthetic showcase and full-stack journeys.', projects: ['pawtel'] },

  { id: 'figma', name: 'Figma', category: 'design', description: 'A collaborative tool for interface design and prototyping.' },
  { id: 'mermaid', name: 'Mermaid', category: 'design', description: 'A text-based syntax for writing diagrams alongside documentation.', context: 'I use it to describe application architecture in the project documentation.', projects: ['pawtel', 'rostaroo'] },
  { id: 'drawio', name: 'draw.io', category: 'design', aliases: ['drawio', 'diagrams.net'], description: 'A visual editor for diagrams such as flowcharts and system maps.' },
  { id: 'lucidchart', name: 'Lucidchart', category: 'design', description: 'A collaborative editor for process and system diagrams.' },
  { id: 'uizard', name: 'Uizard', category: 'design', description: 'A tool for creating wireframes and interface prototypes.' },
  { id: 'gamma', name: 'Gamma', category: 'design', description: 'A tool for creating presentations and visual documents.' },
]
