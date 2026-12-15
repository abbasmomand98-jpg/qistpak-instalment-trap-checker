# QistPak — Instalment Trap Checker (UX Concept)

Rs 11,333 a month. Rs 36,000 extra.

QistPak is an instalment trap checker for Pakistan. December 2026 — phones and fridges on qist everywhere. The monthly figure looks easy; the total is hidden. QistPak prints the honest total behind any monthly figure, compares every published plan for the same phone, plans the save-first route, and spots the 8 traps.

**Live demo:** https://abbasmomand98-jpg.github.io/qistpak-instalment-trap-checker/
**Code:** https://github.com/abbasmomand98-jpg/qistpak-instalment-trap-checker
**Case study:** BEHANCE_URL

## The sample story

Hamza Tariq, 24, Peshawar — wants a Rs 100,000 phone, no credit card. The shop quotes Rs 11,333 a month for 12 months.

| Plan (Rs 100,000 phone) | Total you pay | Extra |
|---|---|---|
| 0% card plan, 6 mo (2.5% fee) | Rs 102,500 | Rs 2,500 |
| Oraan, 10 mo (21%) | Rs 121,000 | Rs 21,000 |
| Samsung/QistBazaar no-card, 12 mo | Rs 125,900 | Rs 25,900 |
| PriceOye/FinPro, 12 mo (36% flat) | Rs 136,000 | Rs 36,000 |

Save-first instead: save Rs 11,333 a month and buy in cash in month 9 (Rs 101,997 saved) — three months sooner, Rs 36,000 kept.

## Honesty note

The person is sample data (an illustrative proto-persona, not an interviewed participant). QistPak is an unofficial UX concept, not affiliated with PriceOye, FinPro, Oraan, JazzCash, QistBazaar, Daraz, Easypaisa, SECP or any bank, and not financial advice. Rates are published figures checked Sep–Dec 2026 — confirm the total before buying. Monthly figures are rounded by the sellers, so monthly × months can differ from the published total by a few rupees (Rs 11,333 × 12 = Rs 135,996; published total Rs 136,000).

Grounded facts used (published rates, Sep–Dec 2026): 0% card plan 6 mo with 2.5% fee = Rs 102,500 total; PriceOye/FinPro flat markup 9% (3 mo), 18% (6), 27% (9), 36% (12) = Rs 136,000 total; Oraan 10.5% over 5 mo (Rs 110,500) and 21% over 10 mo (Rs 121,000, Rs 12,100/mo); JazzCash Yeylo 15% over 60 days = Rs 115,000 (3 × Rs 38,333); Samsung/QistBazaar no-card 30% down (Rs 30,000), repay the Rs 70,000 balance as Rs 75,600 (3 mo), Rs 82,600 (6), Rs 89,600 (9), Rs 95,900 (12 mo, Rs 7,992/mo — extra Rs 25,900, 37% of the balance); Daraz PayLater (Easypaisa) 16% for 1 mo (APR 192%), 30% for 3 mo (APR 120%), late fee 5% capped at Rs 800; bank card instalments HBL 24%/yr + Rs 1,200, UBL 29%/yr; early settlement SCB Rs 1,000 or 5%, MCB Rs 1,200 or 6%; only ~3.11m credit cards (end-2025) vs ~128m adults, so most buyers have no card; SECP BNPL whitelist (Sep 2026): QistBazaar, Baadmay, Alif Shop, PalmPay.

## How it works

Pure HTML/CSS/JS, no frameworks, no build step. Open `index.html` and it runs.

- `data.js` — all canonical data in one place: the persona, the 10 published plans for the Rs 100,000 phone, the QistBazaar ladder, the 8 traps, quiz, checklist, facts. Every number on the page comes from here.
- `logic.js` — pure functions with no DOM access: `check({cash, monthly, months, down})` (honest total, extra, percentage, verdict), `compare(plans)` (sorted by total, cheapest, priciest, spread), `savePlan(...)` (months to cash, saved, leftover, months sooner), `scoreQuiz(...)`, `progress(...)`, and `rs(n)` rupee formatting. Because it is pure, Node can test it directly.
- `app.js` — page wiring only: tab switching, rendering checker/compare/planner/spotter sections from the data, and handling clicks. "Today" is pinned to 2026-12-15 so the sample story stays stable.
- `index.html` / `style.css` — semantic sections per tab, deep violet `#6D28D9` on warm paper `#FAF8FF`, green safe marks, red traps.
- `test.js` — unit tests for the logic and canonical plan math. Run `node test.js`.
- `dom-smoke.js` — a fake-DOM smoke test that loads the real `app.js`, simulates clicks, and checks the rendered figures. Run `node dom-smoke.js`.

## What you can learn from this project

- **Separate data, logic, and wiring.** Plan tables live in `data.js`, maths in `logic.js`, DOM in `app.js`. Change a rate once and the checker, compare table and tests all agree.
- **Pure functions are testable functions.** `check()` and `savePlan()` take inputs and return outputs, so the unit assertions run in Node with no browser.
- **Design for the season.** The checker exists because it is December: qist offers are everywhere, and the monthly figure is the whole sales pitch. Local timing is a feature.
- **Honesty as UI.** "SAMPLE DATA" pills, "published rates", "confirm before buying" and the rounding note are part of the interface, not fine print. Never fake a rate.
- **One canonical story.** Hamza's Rs 11,333 a month against Rs 136,000 total anchors every screen, so the numbers never drift between pages.
- **A fake DOM can smoke-test real wiring.** `dom-smoke.js` builds just enough DOM to run `app.js` and click through it — no dependencies.

## Fork it

Fork this repo and adapt the pattern to your own local problem: swap `data.js` for your country's instalment, BNPL or payday-loan rates; keep the checker → compare → save-first → spotter structure; write your own canonical story with real, dated, labelled figures; and keep the honesty notes. If your town's pain is fridge qist, bike instalments, or school-fee loans — the pattern travels.

Available for new projects: abbasmomand98@gmail.com
