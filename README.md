# Vietnam in Numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/kriptmwan/best-national-statistics-site-20261126-0539-r3/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/kriptmwan/best-national-statistics-site-20261126-0539-r3/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

A national statistics site for Viet Nam — population, economy, society and regions, 2010–2023 — built for the [make.fun](https://make.fun/bounty/best-national-statistics-site-20261126-0539) "Make the best national statistics site" competition (round 4, final round).

## What it is

Six linked sections, every figure sourced and dated:

- **Overview** — hero, six KPI cards (population 100.3m, GDP $430bn, GDP per capita $4,284, exports $355.5bn, urban share 42.4%, life expectancy 74.5 years) and two charts.
- **Population** — growth line 2010–2023 with a year-range toggle, an age pyramid, and the age structure.
- **Economy** — GDP per capita (bars/line toggle, US$/VND toggle), GDP by sector donut, real GDP growth 2010–2023.
- **Society** — literacy, enrolment, health, unemployment, inflation, FDI and poverty, each with source and year.
- **Regions** — the ten largest provinces with a bar chart and a table you can search, filter by region and sort.
- **Sources** — every figure with its publisher, year and note.

All data: General Statistics Office of Viet Nam (GSO) and the World Bank, 2023 edition.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

No build step, no network requests, no libraries — plain static files under `app/` with hand-rolled SVG charts. The entry program is `main.ts` (Node 22); `MAKEFUN_OUTPUT_DIR=out node main.ts` writes the submission output.

## License

MIT — see [LICENSE](LICENSE).
