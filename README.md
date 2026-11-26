# NestEgg — Household Budget

[![best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/quintana111/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/quintana111/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

A household budget site for the fictional Alvarez family (two adults, two
kids, $6,400 a month). Plain static files under `app/`: no build step, no
network requests, no tracking, no sign-in. Open `app/index.html` in a browser
or serve `app/` with any static server.

## What it does

- **Dashboard** — November 2026 at a glance: income, spending, saved amount
  and savings rate, top envelopes, recent transactions, and a plain-English
  heads-up when an envelope goes over.
- **Transactions** — the full ledger (42 rows for November, 31 for October).
  Add, edit and delete transactions, filter by category, search, and switch
  months (October / November 2026, different data each).
- **Budgets** — eight envelope budgets (Housing, Groceries, Transport,
  Utilities, Dining Out, Kids, Health, Fun) with planned vs spent and progress
  bars. Edit any planned amount and every total on the site updates.
- **Goals** — three savings goals (Emergency Fund $10,000, Family Vacation
  $2,500, Car Down Payment $8,000) with add-contribution controls, plus a
  form to start a new goal.
- **Reports** — a monthly bar chart and a category donut (inline SVG, no
  library), and an October-vs-November trend table with plain-English
  takeaways.

Every figure is computed from the transaction rows in `app/data.js`, so the
totals always add up. Edits persist in `localStorage` in the visitor's own
browser; a "Reset demo data" button restores the seed.

## Figures (seed data, November 2026)

Income $6,400.00 · spending $4,707.18 · saved $1,692.82 (26.5%). Planned
envelopes total $4,520.00. October: spending $3,873.28, saved $2,526.72.

## Run it

```sh
npx serve app        # or: python3 -m http.server -d app
```

Then open http://localhost:3000 (or the port your server prints).

## Hand-in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
into `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` with the
vendored `vendor/makefun-frontend.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots in `screenshots/` were taken with Playwright against the local
server (see `dossier.md`).

## Files

- `app/index.html` — page shell and navigation
- `app/style.css` — all styling (system fonts only)
- `app/data.js` — seed data: household, categories, budgets, goals, transactions
- `app/app.js` — state, routing, rendering, all interactions
- `app/charts.js` — inline-SVG bar and donut chart builders
- `main.ts` — the hand-in program
- `vendor/makefun-frontend.ts` — kit library, unchanged
- `dossier.md` — design notes and how each requirement is met
