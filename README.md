# Victor's pixel desktop

Victor Godoy's software development portfolio. Milestone 1 is a local preview with a welcome window, two project previews, a skills list, an About collage and a GitHub contact link.

## Setup and preview

Use Node 22.13 or newer within the Node 22 release line, or Node 24. Run the following from the repository root in a separate terminal tab so Terminal 2 stays free for Git.

```sh
npm ci
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

Open [the local portfolio](http://127.0.0.1:5173/interactive_portfolio/). Use Ctrl+C to stop the server.

| Script | Purpose |
| --- | --- |
| `npm run dev` | Serve the development site. |
| `npm run lint` | Run ESLint. |
| `npm run build` | Check TypeScript and produce the static site in `dist/`. |
| `npm run preview` | Serve an existing build locally at [the production preview URL](http://localhost:4173/interactive_portfolio/) when the default port is available. |

The eventual GitHub Pages target is `https://doyosogo.github.io/interactive_portfolio/`. Vite builds for the repository subpath. The public asset helper applies the same base to artwork URLs.

## Content and artwork

Edit the copy and project records in `src/content.ts`. The character art, project thumbnails and Frankie illustration are original SVG placeholders. PAWTEL and Rostaroo have temporary demo availability notes. Email, LinkedIn and CV links are unset. See the [artwork replacement instructions](docs/ART_ASSETS.md) and [remaining work](docs/ROADMAP.md).
