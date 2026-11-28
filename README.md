# Aldermere in figures

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/lblanda/makefun-best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/lblanda/makefun-best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

<sub>Entered on [make.fun](https://make.fun/?ref=3zwarjv0&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>

A national statistics site for the fictional Republic of Aldermere, built
for the [make.fun](https://make.fun) bounty
**[best-national-statistics-site-20261126-0539](https://make.fun/bounty/best-national-statistics-site-20261126-0539)**.

## What it is

The official statistics of Aldermere — population, economy, health,
education, environment and regions — presented as a working site that runs
entirely from its own files, on a desktop and on a phone, with no network
request.

- **Home** — key figures for 2025, a population trend chart, the economy's
  sector mix, the latest releases, and a search box that finds any
  indicator and links to the page it lives on.
- **Population** — 2015–2025 trend, a 2025 age pyramid, and a sortable
  regional table.
- **Economy** — GDP, unemployment and inflation on switchable tabs, the
  sector mix, and trade figures.
- **Health, Education, Environment** — headline indicators with their
  source and year, plus charts: the electricity mix and CO2 per person.
- **Regions** — a population filter and a sortable table of all six regions.
- **About** — how the figures are made and the country's facts.

Every figure names its source and year. All figures are invented for the
fictional country of Aldermere; no real country's statistics are reproduced.

## Run it

```sh
node serve.mjs
```

Then open http://localhost:8080. Or open `app/index.html` directly in a
browser — the site needs no server and no network.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and
`screenshots/` to the output directory and writes `dossier.json` with the
vendored `vendor/makefun-frontend.ts` library.

## Layout

- `app/index.html` — the single page shell and navigation
- `app/style.css` — the site's look, including its phone layout
- `app/data.js` — every figure, with its source and year
- `app/charts.js` — canvas charts (line, bar, donut, pyramid)
- `app/views.js` — the pages
- `app/main.js` — the router and the working controls
- `screenshots/` — four real renders of the site
- `main.ts` — the hand-in program
- `serve.mjs` — a tiny static server for local testing

## License

MIT — see [LICENSE](LICENSE).
