# GitHub Pages deployment

The portfolio is live on GitHub Pages for `doyosogo/interactive_portfolio`. [Public portfolio](https://doyosogo.github.io/interactive_portfolio/)

## First publication record

| Item | Verified result |
| --- | --- |
| Published | 3 December 2026 UTC |
| Revision | `18ad080474ac0f3eb9d93ea8adcf0f0cc2118823` |
| CI | Passed for the published revision. [CI run](https://github.com/doyosogo/interactive_portfolio/actions/runs/47045438138) |
| Pages | Both build and deploy passed. [Deployment run](https://github.com/doyosogo/interactive_portfolio/actions/runs/47046235461) |
| Publishing source | GitHub Actions, confirmed through the authenticated Pages API |
| Public verification | The homepage returned HTTP 200 and rendered at 1440px and 390px in headless Chrome. The JavaScript, stylesheet, favicon, artwork and all 11 case-study screenshots loaded. All four project hashes opened directly and after refresh. |
| Interaction verification | PAWTEL submitted a fictional request and moved it to awaiting payment. Rostaroo added a draft shift, published and showed it in Employee preview. Both demos preserved state through minimise and restore. Skills filtering, Tools search and Oona’s disclosure passed. |
| README gallery | All seven relative PNG paths from the committed README returned valid PNGs from GitHub. |

The phone check used viewport emulation. The two demos exercised fictional browser state.

## PDF companion publication

| Item | Verified result |
| --- | --- |
| Published | 3 December 2026 UTC |
| Revision | `271e8c16f3ff72ae87846e64beee0e5d22bd9900` |
| CI | Passed for the published revision. [CI run](https://github.com/doyosogo/interactive_portfolio/actions/runs/47048774741) |
| Pages | Build and deploy passed. [Deployment run](https://github.com/doyosogo/interactive_portfolio/actions/runs/47048869025) |
| Download | The Contact link led to the [public PDF](https://doyosogo.github.io/interactive_portfolio/downloads/victor-godoy-portfolio.pdf). It returned HTTP 200 with `application/pdf`, a valid PDF signature and an exact byte match to the committed 3,512,604-byte file. |
| Browser checks | Headless Chrome at 1440px and 390px opened all four case studies. PAWTEL reached Awaiting payment and Rostaroo displayed the published shift in Employee preview. Both retained state through minimise and restore. The [public print view](https://doyosogo.github.io/interactive_portfolio/?print=1) rendered all four sections and decoded their screenshots at both widths. |

The mobile check used viewport emulation.

## Rostaroo 2.0 portfolio publication

| Item | Verified result |
| --- | --- |
| Published | 4 December 2026 UTC |
| Revision | `2ac37ebad61b4fabf5289b732462b7627a590a8c` |
| CI | Passed for the exact published revision. [CI run](https://github.com/doyosogo/interactive_portfolio/actions/runs/47308513887) |
| Pages | One manual dispatch for that revision. Both build and deploy passed, and the Pages environment returned the expected URL. [Deployment run](https://github.com/doyosogo/interactive_portfolio/actions/runs/47308592068) · [Public portfolio](https://doyosogo.github.io/interactive_portfolio/) |
| Rostaroo presentation | Headless Chrome at 1440 and 390 CSS pixels verified the official logo, premium dashboard preview, direct hash and refresh. The desktop and mobile galleries decoded all 25 approved captures, including those under **More screenshots**. |
| Interactions | Enlarged viewing, arrow navigation, Escape, focus restoration, Back and Forward, and minimise/restore passed at both widths. Minimise/restore retained the selected Rostaroo image and the published fictional roster. PAWTEL reached Awaiting payment. Anivue, GymQuest, Skills, Tools and Oona passed smoke checks. |
| Download and print | Contact linked to the [public PDF](https://doyosogo.github.io/interactive_portfolio/downloads/victor-godoy-portfolio.pdf). It returned HTTP 200 with `application/pdf` and a valid PDF signature. The 4,867,080-byte response matched the committed file exactly. The [print view](https://doyosogo.github.io/interactive_portfolio/?print=1) rendered all four sections with the current Rostaroo logo, Manager Dashboard and MVP copy. |
| README gallery | All seven PNG paths resolved on GitHub at the published revision and matched their committed bytes, including the refreshed Projects, Rostaroo demo and About images. |

The mobile checks used viewport emulation. Both demos used fictional browser state. The Rostaroo demo covers drafting and first publication.

## Repository and runtime

Keep the release on `main`, with Actions enabled and the official actions permitted by repository policy. GitHub’s public-repository Pages plan is sufficient for this site. The repository was verified public before the first release. Use Node.js 24 for release checks. It matches the engines in `package.json`; npm installs from `package-lock.json` using `npm ci`. The workflows use GitHub-hosted Ubuntu runners and GitHub’s built-in credentials. [GitHub Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

Vite’s production base is `/interactive_portfolio/`. The shared asset helper uses that base for artwork and screenshots. `npm run build` checks TypeScript and writes the static site to the ignored `dist/` directory. Project links use fragments on the homepage, so GitHub Pages serves the same HTML for all four case studies. Both interactive demos run in the visitor’s browser.

## Automated checks

**CI** runs for pushes to `main` and pull requests. It checks out the event revision, installs locked dependencies, then runs lint, tests and the production build. Its only repository permission is `contents: read`. Review the **checks** job in the pull request or the repository’s **Actions** tab.

## Release procedure

1. Review the changes and merge or push the approved revision to `main`. In **Actions → CI**, verify that the run for that revision passes.
2. Confirm that **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions**. Check that existing `github-pages` environment rules permit deployment from `main`. [GitHub Pages settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
3. Open **Actions → Deploy to GitHub Pages → Run workflow**, select **main**, and confirm **Run workflow**. The workflow must be present on the default branch for manual dispatch. [Running a workflow manually](https://docs.github.com/en/actions/managing-workflow-runs-and-deployments/managing-workflow-runs/manually-running-a-workflow)
4. Open the new run and check both **build** and **deploy**. Complete any existing environment approval if GitHub requests it. Use the URL returned by the **Deploy to GitHub Pages** step and exposed on the `github-pages` environment. [GitHub Pages workflow model](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

The manual workflow accepts `refs/heads/main` only. It checks out the dispatch SHA so a subsequent push cannot change the revision being published. The build job has contents and Pages read access and rechecks lint, tests and TypeScript before uploading only `dist/`. Pages setup reads the existing settings. The dependent deploy job has `pages: write` and `id-token: write` for the deployment and its short-lived identity token. Deployments on the same ref are serialised, and an in-progress run can finish.

The first release used the existing Actions policies and environment protections. Future dispatches follow the same repository rules.

## Verify the public release

- Open the returned URL in a fresh browser. Check the homepage, favicon, artwork and gallery screenshots. Confirm that application assets load under `/interactive_portfolio/assets/`.
- Paste each fragment directly after the homepage URL and refresh. Check `#project-pawtel`, `#project-rostaroo`, `#project-anivue` and `#project-gymquest`.
- Try both browser demos, minimise and restore one project, and check navigation, Skills, Tools and Oona at desktop and phone widths.
- Follow **Download portfolio PDF** in Contact. Check the PDF response against the committed file and open `?print=1` to verify the print sections and images.
- Check visitor-facing links and record the deployed commit and workflow run for future reference. Email, LinkedIn and CV links are pending, and character artwork uses the documented placeholders.

## Update or recover

Review changes through a pull request, wait for CI on the updated `main`, then dispatch the manual Pages workflow again. Use the new run’s environment URL and repeat the public smoke check.

If a published update needs reversing, identify the deployed revision from its run. Prepare a reviewed Git revert on a branch and merge it into `main` once checks pass. Dispatch a fresh Pages run on that corrected revision and verify the returned URL. This keeps the rollback in Git history and produces a new artifact from reviewed source.
