# NestEgg — Household Budget — dossier

## What the site is

NestEgg is a household budget site for a fictional family, the Alvarez family
— Maya and Leo, plus Sofia (9) and Noah (6) — living on $6,400 a month. It is
a working tool, not a mockup: a month overview, a full transaction ledger,
eight envelope budgets, three savings goals, and October-vs-November reports.
Every figure on every page is computed from the same transaction rows, so the
dashboard, budgets and reports can never disagree. Edits persist in the
visitor's own browser (localStorage); nothing is sent anywhere and nothing is
fetched from the network.

## Design decisions

- **One-page app, five hash sections** (`#/dashboard`, `#/transactions`,
  `#/budgets`, `#/goals`, `#/reports`), all reached from the top nav. Hash
  routing keeps the site a single static `index.html` with no build step.
- **Warm paper-and-leaf look**: deep green header, cream background, amber
  accent, system fonts only. No webfonts, no external images, no libraries —
  charts are hand-built inline SVG. First load is five small local files.
- **Real, consistent figures**: November 2026 has 42 seeded rows (39 expenses
  + 3 income), October 31 rows. November: income $6,400.00, spending
  $4,707.18, saved $1,692.82 (26.5%). October: spending $3,873.28, saved
  $2,526.72. Envelopes total $4,520 planned. The November overspend is honest
  and explained (a $120 plumber visit, a $185 car service) rather than hidden.
- **Every control works**: add / edit / delete transactions, filter by
  category, free-text search, month switcher, editable planned budget amounts,
  add-to-goal contributions, and a create-a-goal form. A "Reset demo data"
  button restores the seed.
- **Source split by job**: `data.js` (seed data), `app.js` (state, routing,
  rendering, interactions), `charts.js` (SVG chart builders), `style.css`
  (all styling), `index.html` (shell + nav).

## How to run it

Serve `app/` with any static server, e.g. `npx serve app` or
`python3 -m http.server -d app`, and open the printed URL in desktop Chrome
or on a phone. Or open `app/index.html` directly from disk.

Hand-in program (`main.ts`, Node 22, standard library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

It copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored `vendor/makefun-frontend.ts`.

## Screenshots

All four were taken with Playwright against a local server, from the site's
own code, in fresh browser contexts (no stored edits):

1. `1-dashboard.png` (1280×720) — the dashboard cover: income, spending,
   saved, savings rate, top envelopes with progress bars, recent transactions.
2. `2-budgets.png` (1280×720) — the Budgets view: planned vs spent totals and
   the envelope cards with editable planned amounts.
3. `3-transactions.png` (1280×720) — the Transactions view: month switcher,
   category filter, search, add-transaction form, and the November ledger.
4. `4-dashboard-phone.png` (390×844) — the dashboard on a phone-sized screen:
   nav wraps, cards stack two-across, everything stays readable.

## How each requirement is met

- **Working household budget site, desktop and phone**: five functional
  sections behind nav links; verified in Chromium at 1280×720 and 390×844.
- **Real figures, no placeholders**: 73 seeded transactions across two months;
  all totals computed from them; no lorem, no empty sections.
- **Every control does what it says**: exercised in an automated browser run
  — add (42→43 rows, dashboard spending $4,707.18→$4,740.18), search
  ("GreenMart" → 7 rows), month switch (October ledger, 31 rows), budget edit
  (Groceries $850→$900, planned total $4,520→$4,570), goal contribution
  (Emergency Fund $7,200→$7,300), edit and delete of a transaction.
- **Zero network requests**: the browser run recorded only the five local
  files (`index.html`, `style.css`, `app.js`, `data.js`, `charts.js`); no
  external fetches, fonts or images.
- **Original**: the NestEgg name, Alvarez family, copy, palette and charts are
  original to this entry.
- **Static, no build step**: `app/` is plain HTML/CSS/JS; `main.ts` only copies
  files and builds the dossier.
