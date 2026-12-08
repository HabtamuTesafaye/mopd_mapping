# DPMES System Map

A map of the DPMES systems for developers: what each system does, how its parts connect, and where every part lives in the other systems. Open it when you're lost.

Live site: https://habtamutesafaye.github.io/mopd_mapping/

## What's in here

| Path | What it is | Public? |
|---|---|---|
| `public-site/index.html` | The page shell: header, theme switch, script list. | Yes |
| `public-site/data/*.js` | **One file per system**, plus `overview.js` for cross-system links and the big picture. This is where you work. | Yes |
| `public-site/assets/atlas.js` | The renderer. Builds the Atlas map, Big picture, system pages, search and detail panel from the data. You shouldn't need to edit it to add a system. | Yes |
| `public-site/assets/atlas.css` | All styles and colour tokens, light and dark. | Yes |
| `private/` | Full internal version with addresses and endpoints. Ignored by git. | **No** |
| `design/FIGMA_PROMPT.md` | Prompt and design principles for redesigning the layout in Figma. | Yes |
| `.claude/skills/frontend-design/` | Anthropic's design skill used for this layout. | Yes |
| `.github/workflows/deploy-pages.yml` | Deploys `public-site/` to GitHub Pages on every push to `main`. | |

## Views

- **Atlas**: every system on one zoomable map. Each colour is a system, each box is a part, dashed lines show where a part lives in another system. Search finds any page, role or part. Click a box to see what it is, what it does, what it connects to and which pages use it. Links like `#find-portal-mer` open the map on one part.
- **Big picture**: the idea, what each system answers, where each part ends up, what changes, the two kinds of tracking, and federal-to-woreda.
- **One page per system**: data model, how work flows, extra sections, pages, roles, and (if given) who sees what.

## Add a new system

1. Copy `public-site/data/timeseries.js` to `public-site/data/<your-id>.js`.
2. Change `id`, `name`, `question`, `summary`, `users`, `gaps` (or `adds`), `stack`.
3. Pick a colour line not in use: `--l-4` amber, `--l-5` brick or `--l-6` teal.
4. Fill in:
   - `entities`: the parts. Each needs `id`, `name`, `is` (what it is), `does` (what it does) and a box position `x, y, w, h`. Set `size: [width, height]` for the diagram. Use `kind: "role"` for people.
   - `links`: `["from-id", "to-id", "label"]`. Add `{ key: true }` for the main data path, `{ dash: true }` for inferred links.
   - `flows`: ordered steps, each with `who`, `title`, `text`.
   - `pages`: `group`, `name`, `is`, `view`, `change`, and `uses` (entity ids the page works with).
   - `roles`: `name`, `text`, optional `family`.
5. Add a `<script src="data/<your-id>.js"></script>` line in `index.html`, before `overview.js`.
6. In `data/overview.js`, add `bridges` for parts that live in another system, or for data one system reads from another, for example `["newsys:indicator", "portal:ind", "joins the registry"]`, and add the id to `order`.
7. Preview locally (below), then commit and push.

Keep the public files free of internal web addresses, API paths and real figures. The deploy stops if it finds `mopd.gov.et`, `mons.gov.et`, `/api/` paths or KPI codes.

## Preview locally

```bash
python3 -m http.server 8000 --directory public-site
```

Then open http://localhost:8000.

## Deploy

Every push to `main` that changes `public-site/` redeploys the site in about a minute. You can also run **Actions → Deploy to GitHub Pages → Run workflow**.
