# Milestone 1 — foundation and first pixel-art preview

Implement this milestone in my existing local folder:
`/Users/godoysignature/Desktop/SE_Projects/interactive_portfolio`

This is Victor Godoy's personal software-development portfolio. GitHub owner: `doyosogo`. Repository name: `interactive_portfolio`. Eventual hosting: GitHub Pages at the repository subpath `/interactive_portfolio/`.

## Working agreement

- Terminal 1 is Codex; Terminal 2 is my commands/Git terminal.
- Inspect the working directory, applicable AGENTS.md instructions, Git root, branch, remotes and existing files before changing anything. Stop if this is a different repository. Preserve existing work; do not overwrite a non-empty scaffold blindly.
- Work only inside this project. Do not modify or inspect sibling projects for this milestone.
- Implement only Milestone 1. Do not stage, commit, push, publish, create remote resources, or change Git remotes. I will send your report to ChatGPT for review and perform Git operations myself after approval.
- Use ordinary project-local dependency installation. No paid services, API keys, backend, database, Docker or global/system installations are needed. If Node is incompatible with the selected Vite release, explain the blocker instead of silently downgrading or changing system software.
- Never put credentials, tokens, personal documents, private contact details or machine-specific settings into source control. Add an appropriate .gitignore for dependencies, build output, local environment files, logs and macOS metadata. A .env.example may be tracked only if needed and free of secrets.
- Use terminal/files for implementation. Do not take control of my desktop or browser UI. If a CLI browser-testing tool is already available, it may be used locally; report exactly what was actually verified. Do not require a browser installation for this milestone.
- Explain important commands, implementation decisions and trade-offs in accessible language. I want to learn from the project.
- Create or carefully update AGENTS.md to preserve these workflow rules and the agreed design direction for future milestones.

## Stack and scope

Use React, TypeScript, Vite, npm and custom CSS. Use a supported stable toolchain compatible with the installed Node version and retain package-lock.json. Keep dependencies small. Animation libraries can be added when a later milestone needs them.

Use a single semantic page with ordinary anchor navigation. Set Vite's base to `/interactive_portfolio/` and handle public asset URLs through `import.meta.env.BASE_URL` or an equivalent safe helper. The initial build must work beneath that subpath. Deployment automation comes later.

Create a real first visual preview, including the welcome area, two project previews, a skills section, an About collage and a contact area. This milestone should establish the design and layout without implementing a full desktop/window manager.

## Visual direction

The theme combines late-1990s/early-2000s computer interfaces with GBA/NDS-era and modern indie pixel-art sensibilities. Influences include Pokemon on handhelds, Celeste, Stardew Valley, Sea of Stars and Crossing Souls. Create an original visual system; do not copy their characters, music, graphics or logos.

Working identity: Victor's pixel desktop. Frankie, my continually upgraded PC, can appear as a small personal reference. The page title should clearly identify Victor Godoy and software development.

- Start with a restrained lavender/blue palette, pale readable panel interiors, dark navy outlines and selective warm yellow/coral accents. Define reusable CSS tokens for palette, spacing, borders, shadows and motion.
- Use crisp stepped edges, square controls, pixel-style window chrome, compact title bars, original pixel icons and solid offset shadows. Avoid soft blur effects, glossy gradients, glass panels and oversized rounded cards.
- Keep the layout spacious enough to read. Use strong headings, readable contrast and body text of at least 16px. Pixel typography should support short headings and labels; use a legible body face. If adding a font, self-host a suitably licensed font and include its licence. A local monospace fallback is acceptable initially.
- Keep all text as accessible HTML. The portfolio itself must not be a single screenshot or canvas.
- Use original CSS/SVG placeholder artwork with a coherent low-resolution grid. SVG placeholders should use integer-aligned shapes and crisp rendering. Apply pixelated image rendering and whole-number artwork scaling where practical; do not stretch character proportions.
- On desktop, the About area should resemble an arranged collage of retro windows: a tall full-body character panel on the left, a portrait panel and smaller profile/story panels beside it. On phones, stack those panels in a sensible reading order.
- Keep navigation, body text and controls crisp and accessible while the surrounding art expresses the pixel style.

## Page content

Use UK English and natural, personal wording. Keep longer copy in editable data/content modules, separate from layout components.

### Welcome

Heading:
"Hi, I'm Victor, and I love computers :)"

Short introduction:
"I'm a software developer based in Adelaide with a background in graphic design. I turn curiosity and creativity into useful web applications, from pet boarding with PAWTEL to hospitality rostering with Rostaroo."

Provide working links to Projects and About, plus a link to my public GitHub profile: `https://github.com/doyosogo`.

### About

Use the following fuller text, split into readable paragraphs:

"I've spent a good part of my life in front of a screen, from a Game Boy and my old Xbox to the desktop PC I've been upgrading, one part at a time, since 2013. I call it Frankie, short for Frankenstein. At this point, it's probably a Ship of Theseus situation.

I've always liked taking things apart to understand how they work, then figuring out how to put them back together. That curiosity has followed me through hardware, graphic design and now software development. As long as I'm creating something and learning along the way, I'm happy to keep going.

These days, I put that energy into building useful applications. PAWTEL is my take on a pet-boarding marketplace, and Rostaroo is a tool I'm building to make staff rostering easier for hospitality managers. I enjoy bringing creativity and practical problem-solving together, and there's always something new I want to learn."

Include modest factual profile labels such as "Based in Adelaide", "Brazilian" and "Design background". Include a small Oona companion panel identifying her as my Ragdoll cat. Do not invent my age, zodiac sign, achievements, employment history, proficiency levels or personal statistics.

### Projects and skills

Use typed project records for PAWTEL and Rostaroo. Describe their purposes as above. Both use React/TypeScript, FastAPI/Python and PostgreSQL, but their exact implemented features will be audited in a later milestone.

Use labelled placeholder thumbnails. Do not invent live-demo URLs, repository URLs, product screenshots, users, testimonials, completion claims, metrics or production capabilities. Show an honest temporary note where a demo is unavailable; do not add buttons that pretend to launch a working demo.

Start the skills section with React, TypeScript, JavaScript, Python, FastAPI, PostgreSQL, SQL, Git/GitHub, Docker and interface design. These are an initial selection, not a complete verified proficiency inventory. Keep skills data easy to extend and do not use percentage-based skill ratings.

The contact area may link to my public GitHub profile. Leave email, LinkedIn and CV URLs unset until I provide them. Do not invent contact details, use dead links, or create a fake CV download.

## Placeholder artwork and asset replacement

I will create my final pixel-art portrait and Oona artwork in another ChatGPT conversation. Do not generate final portraits or block progress on missing artwork. The cat style reference is a small seated, blocky pixel-art cat with a clear silhouette, dark outline and a raised tail. My final cat should represent Oona, a Ragdoll.

Create visibly provisional original assets and an asset configuration module that records paths, native dimensions, alt text and placeholder status. Keep layout dimensions stable when assets are replaced. Document precise replacement steps in `docs/ART_ASSETS.md`.

Initial asset contracts:
- Victor portrait: 128 x 128 pixels, transparent PNG, head and shoulders.
- Victor full-body illustration: 96 x 160 pixels, transparent PNG, optional final artwork; retain an original placeholder meanwhile.
- Oona seated: 48 x 48 pixels, transparent PNG, whole cat including tail inside the frame.

SVG placeholders can use these native viewBox dimensions. They must clearly be development placeholders rather than claims of finished likenesses. Put placeholder assets under public/assets/placeholders and prepare public/assets/characters for later replacements. Keep configuration paths relative to the Vite base helper.

Do not request sprite sheets yet. Record that future animation frames must share the same canvas and consistent character positioning, with exact frame counts and dimensions to be agreed before artwork creation. Codex may create original small folder, computer and navigation icons without extra artwork from me.

## Initial interactions and accessibility

Implement working anchor navigation, visible keyboard focus, responsive button states and a small accessible Oona interaction: selecting her shows a brief introduction, such as "Hi, I'm Oona, Victor's Ragdoll and desktop supervisor." Make it work with touch and keyboard too, without relying on hover.

Keep motion restrained initially and respect prefers-reduced-motion for every animation. Avoid automatic audio, required dragging, double-click-only controls and forced loading sequences. If a title-bar control looks interactive, it must work or be clearly decorative and excluded from keyboard interaction.

Full draggable/minimisable project windows, richer demos, skill-to-project filters, animated sprites, wallpaper settings and optional discoveries belong to later milestones. Preserve them in a short `docs/ROADMAP.md`, with content verification before public release and a later PDF companion.

## Validation and handoff

Provide npm scripts for development, linting and production builds. The production build must include TypeScript checking. Run lint and build, fixing failures. Check asset URL handling under `/interactive_portfolio/`. Do not add trivial tests that only repeat static implementation details.

If browser verification is available through existing CLI tooling, inspect desktop and mobile layouts, keyboard focus and the Oona interaction. Otherwise state that visual/browser verification remains pending; a successful build is not proof that the layout looks correct.

Update README.md with setup, scripts, required Node version, preview instructions, current placeholders, eventual GitHub Pages target and outstanding work. Keep the documentation accurate to this milestone.

Return:
1. What changed and why, including the main file locations.
2. Commands/checks actually run and their results, including any failures or limitations.
3. The actual local preview URL if a server is running; otherwise the exact command I can run in an extra preview tab. Keep Terminal 2 free for Git.
4. A short visual-review checklist for desktop and mobile.
5. Artwork still needed, including the agreed native sizes.
6. Important technical explanations and one useful interview takeaway.
7. Final `git status --short --branch` output, with changes left unstaged.

Stop after Milestone 1. Do not stage, commit, push or deploy.
