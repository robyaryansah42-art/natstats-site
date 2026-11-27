# NusaData — Statistik Indonesia

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/robyaryansah42-art/natstats-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/robyaryansah42-art/natstats-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

An entry for make.fun's [Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539) bounty.

**NusaData** is an offline national statistics site about **Indonesia**, built from
static files only — no build step, no network request, no tracker. Every figure
carries its source and year.

## What it covers

- **Beranda** — six headline indicators (population, GDP, GDP per capita,
  poverty, unemployment, HDI), GDP-growth and population charts, the five
  largest provinces, and the latest official releases.
- **Penduduk** — population trend, age structure, and the ten largest provinces
  with population, share, and density.
- **Ekonomi** — GDP growth (with a toggle to nominal GDP), GDP by sector,
  top export products and destinations, trade, FDI, and inflation.
- **Sosial** — poverty trend, unemployment trend, and the components of the
  Human Development Index.
- **Provinsi** — a searchable, sortable table of the ten largest provinces.
- **Metode & Sumber** — definitions, the sources behind every figure, and a
  one-click CSV download of the headline indicators.

## Figures (reference year 2024)

| Indicator | Value | Source |
| --- | --- | --- |
| Population | 283.5 million | World Bank WDI / UN WPP |
| GDP (nominal) | US$ 1.40 trillion | BPS |
| GDP growth | 5.03% | BPS |
| GDP per capita | US$ 4,925 | BPS / World Bank |
| Poverty | 8.57% (Sep 2024) | BPS |
| Open unemployment | 4.91% (Aug 2024) | BPS Sakernas |
| HDI | 75.02 | BPS |
| Life expectancy | 74.15 years | BPS |
| Goods exports | US$ 264.7 billion | BPS (customs) |

## Run it

Serve `app/` with any static server and open `index.html`, for example:

```sh
cd app && python3 -m http.server 8080
```

Then open http://localhost:8080 — it works on desktop and on a phone, fully
offline.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored make.fun library (`vendor/makefun-frontend.ts`).

## License

MIT — see [LICENSE](LICENSE).
