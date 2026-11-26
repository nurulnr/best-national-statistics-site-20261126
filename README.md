# NusaStat — Indonesia in numbers

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/nurulnr/best-national-statistics-site-20261126/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/nurulnr/best-national-statistics-site-20261126/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

An original national statistics site for Indonesia, built for the
[make.fun "Make the best national statistics site" bounty](https://make.fun/bounty/best-national-statistics-site-20261126-0539).
It runs in a web browser from static files with no network request, on
desktop and on a phone.

## What it is

NusaStat puts Indonesia's headline statistics in one place, each figure
with its source and year:

- **Overview** — eight headline indicators (population, GDP, growth, GDP
  per capita, inflation, unemployment, poverty, life expectancy), GDP
  growth and population charts, and the latest BPS releases.
- **Economy** — GDP with a US$/Rp toggle, growth and inflation charts,
  sector shares of GDP, and 2024 trade in goods.
- **People & society** — population and poverty trends, age structure,
  and living standards (density, inequality, urban share).
- **Labour market** — labour force, employment, unemployment trend and
  the formal/informal split.
- **Provinces** — the ten largest provinces, a sortable table and a
  working CSV download.
- **Sources & methods** — every publisher, how to cite a figure, and the
  methods behind each indicator.

Every control works: hash-route navigation, an indicator search box,
5/10-year chart ranges, a currency toggle, sortable table columns and a
CSV export. All data is bundled with the page — the site makes no network
requests.

## Figures

Real published statistics for 2024, the latest complete year: population
283.5 million (UN), GDP US$1.40 trillion growing 5.03% (BPS / World
Bank), inflation 1.57% (BPS), unemployment 4.76% (BPS Sakernas),
poverty 8.57% (BPS). Sources and years are shown beside every figure
in the site itself; see `app/data.js` for the full dataset.

## Run it

```sh
node serve.mjs          # serves app/ at http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and
`screenshots/` to the output directory and writes `dossier.json` with
the vendored make.fun library in `vendor/makefun-frontend.ts`.

## License

MIT — see [LICENSE](LICENSE).
