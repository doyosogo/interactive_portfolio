# GitHub Pages deployment

Target repository `doyosogo/interactive_portfolio`. Planned public URL `https://doyosogo.github.io/interactive_portfolio/`. Verify the live URL after the first successful deployment.

## Repository and runtime

Keep the release on `main`, with Actions enabled and the official actions permitted by repository policy. GitHub’s public-repository Pages plan is sufficient for this site. Confirm the repository’s visibility and Pages eligibility before release. Use Node.js 24 for release checks. It matches the engines in `package.json`; npm installs from `package-lock.json` using `npm ci`. The workflows use GitHub-hosted Ubuntu runners and GitHub’s built-in credentials. [GitHub Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

Vite’s production base is `/interactive_portfolio/`. The shared asset helper uses that base for artwork and screenshots. `npm run build` checks TypeScript and writes the static site to the ignored `dist/` directory. Project links use fragments on the homepage, so GitHub Pages serves the same HTML for all four case studies. Both interactive demos run in the visitor’s browser.

## Automated checks

**CI** runs for pushes to `main` and pull requests. It checks out the event revision, installs locked dependencies, then runs lint, tests and the production build. Its only repository permission is `contents: read`. Review the **checks** job in the pull request or the repository’s **Actions** tab.

## First publication

1. Review the changes and merge or push the approved revision to `main`. In **Actions → CI**, verify that the run for that revision passes.
2. In the repository, open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**. Confirm that repository policy permits the actions and that the `github-pages` environment, if already configured, allows deployments from `main`. [GitHub Pages settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
3. Open **Actions → Deploy to GitHub Pages → Run workflow**, select **main**, and confirm **Run workflow**. The workflow must be present on the default branch for manual dispatch. [Running a workflow manually](https://docs.github.com/en/actions/managing-workflow-runs-and-deployments/managing-workflow-runs/manually-running-a-workflow)
4. Open the new run and check both **build** and **deploy**. Complete any existing environment approval if GitHub requests it. Use the URL returned by the **Deploy to GitHub Pages** step and exposed on the `github-pages` environment. [GitHub Pages workflow model](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

The manual workflow accepts `refs/heads/main` only. It checks out the dispatch SHA so a subsequent push cannot change the revision being published. The build job has contents and Pages read access and rechecks lint, tests and TypeScript before uploading only `dist/`. Pages setup reads the existing settings. The dependent deploy job has `pages: write` and `id-token: write` for the deployment and its short-lived identity token. Deployments on the same ref are serialised, and an in-progress run can finish.

Repository Pages source, Actions policy, default branch settings and environment protections still need confirmation in GitHub. The workflows were validated locally. Hosted CI, artifact upload and deployment need their first successful runs.

## Verify the public release

- Open the returned URL in a fresh browser. Check the homepage, favicon, artwork and gallery screenshots. Confirm that application assets load under `/interactive_portfolio/assets/`.
- Paste each fragment directly after the homepage URL and refresh. Check `#project-pawtel`, `#project-rostaroo`, `#project-anivue` and `#project-gymquest`.
- Try both browser demos, minimise and restore one project, and check navigation, Skills, Tools and Oona at desktop and phone widths.
- Check visitor-facing links and record the deployed commit and workflow run for future reference. Email, LinkedIn and CV links are pending, and character artwork uses the documented placeholders.

## Update or recover

Review changes through a pull request, wait for CI on the updated `main`, then dispatch the manual Pages workflow again. Use the new run’s environment URL and repeat the public smoke check.

If a published update needs reversing, identify the deployed revision from its run. Prepare a reviewed Git revert on a branch and merge it into `main` once checks pass. Dispatch a fresh Pages run on that corrected revision and verify the returned URL. This keeps the rollback in Git history and produces a new artifact from reviewed source.
