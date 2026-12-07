# DPMES System Map

An onboarding map of three national M&E systems: DPMES Classic (performance tracking), the Time-Series site (statistics over time) and the National DPMES Portal that merges them.

## What's in here

| Path | What it is | Public? |
|---|---|---|
| `public-site/index.html` | Cleaned map: diagrams, flows, roles. No addresses, API paths or real figures. | Yes, deployed to GitHub Pages |
| `private/dpmes-system-map.html` | Full internal version with routes, endpoints and real examples. | **No.** Ignored by git. Share only through a private channel. |
| `.github/workflows/deploy-pages.yml` | Deploys `public-site/` to GitHub Pages on every push to `main`. | |

The site is a single static HTML file, so there is no build step. Open `public-site/index.html` in a browser to preview it.

## Deploy

1. Create a GitHub repository and push this folder to its `main` branch.
2. In the repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push again (or run the workflow from the **Actions** tab). The site URL appears in the workflow run.

The workflow stops the deploy if `public-site/` contains internal addresses (`mopd.gov.et`), API paths (`/api/v1`) or KPI codes, so the full version can't go live by accident.

## Updating

Edit `public-site/index.html`, then commit and push to `main`.
