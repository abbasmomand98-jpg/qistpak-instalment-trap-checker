// QistPak canonical data. Published rates checked Sep-Dec 2026 for a
// Rs 100,000 phone — cite as published rates, confirm before buying.
// Persona is a sample proto-persona; rates are published figures.
const QistPakData = {
  today: "2026-12-15",
  persona: { name: "Hamza Tariq", age: 24, city: "Peshawar", cashPrice: 100000, hasCard: false },
  canonical: { cash: 100000, monthly: 11333, months: 12, down: 0, total: 136000, extra: 36000, pct: 36 },
  // Every plan below is for the same Rs 100,000 phone. Monthly figures are
  // the published rounded figures, so monthly x payments may differ from the
  // published total by a few rupees (e.g. 11,333 x 12 = 135,996 ~ 136,000).
  plans: [
    { id: "card0", name: "0% card plan, 6 mo", term: "6 months", payments: 6, down: 0, monthly: 17083, total: 102500, extra: 2500, note: "0% markup + 2.5% processing fee — needs a credit card", tag: "CHEAPEST" },
    { id: "priceoye3", name: "PriceOye/FinPro, 3 mo", term: "3 months", payments: 3, down: 0, monthly: 36333, total: 109000, extra: 9000, note: "9% flat markup", tag: "" },
    { id: "oraan5", name: "Oraan, 5 mo", term: "5 months", payments: 5, down: 0, monthly: 22100, total: 110500, extra: 10500, note: "10.5% markup", tag: "" },
    { id: "yeylo", name: "JazzCash Yeylo, 60 days", term: "60 days", payments: 3, down: 0, monthly: 38333, total: 115000, extra: 15000, note: "15% over 60 days, 3 payments", tag: "" },
    { id: "priceoye6", name: "PriceOye/FinPro, 6 mo", term: "6 months", payments: 6, down: 0, monthly: 19667, total: 118000, extra: 18000, note: "18% flat markup", tag: "" },
    { id: "oraan10", name: "Oraan, 10 mo", term: "10 months", payments: 10, down: 0, monthly: 12100, total: 121000, extra: 21000, note: "21% markup", tag: "" },
    { id: "qistbazaar12", name: "Samsung/QistBazaar no-card, 12 mo", term: "12 months", payments: 12, down: 30000, monthly: 7992, total: 125900, extra: 25900, note: "30% down (Rs 30,000); repay Rs 70,000 as Rs 95,900 — extra is 37% of the balance", tag: "NO CARD" },
    { id: "priceoye9", name: "PriceOye/FinPro, 9 mo", term: "9 months", payments: 9, down: 0, monthly: 14111, total: 127000, extra: 27000, note: "27% flat markup", tag: "" },
    { id: "daraz3", name: "Daraz PayLater, 3 mo", term: "3 months", payments: 3, down: 0, monthly: 43333, total: 130000, extra: 30000, note: "30% over 3 mo (APR 120%); late fee 5%, capped Rs 800", tag: "" },
    { id: "priceoye12", name: "PriceOye/FinPro, 12 mo", term: "12 months", payments: 12, down: 0, monthly: 11333, total: 136000, extra: 36000, note: "36% flat markup — Hamza's quote", tag: "+36%" }
  ],
  // QistBazaar no-card ladder (30% down = Rs 30,000, balance Rs 70,000):
  qistBazaarLadder: [
    { months: 3, repay: 75600, total: 105600, extra: 5600 },
    { months: 6, repay: 82600, total: 112600, extra: 12600 },
    { months: 9, repay: 89600, total: 119600, extra: 19600 },
    { months: 12, repay: 95900, total: 125900, extra: 25900 }
  ],
  traps: [
    { title: "Monthly-only headline", fix: "Rs 11,333 a month hides Rs 136,000 total. Always ask for the total." },
    { title: "\u201c0%\u201d with a processing fee", fix: "0% card plan still adds 2.5% — Rs 2,500 on Rs 100,000." },
    { title: "Down payment left out of the total", fix: "Rs 30,000 down is still your money. Add it before comparing." },
    { title: "Flat % sold as a yearly rate", fix: "36% flat over 12 months is not a 36% yearly rate — it costs more." },
    { title: "Late-fee small print", fix: "Daraz PayLater late fee: 5% of the amount, capped at Rs 800." },
    { title: "Early-settlement fee", fix: "Exiting early costs too: SCB Rs 1,000 or 5%, MCB Rs 1,200 or 6%." },
    { title: "No-card markup", fix: "QistBazaar 12 mo: Rs 25,900 extra on a Rs 70,000 balance — 37%." },
    { title: "Not on the SECP whitelist", fix: "Sep 2026 BNPL whitelist: QistBazaar, Baadmay, Alif Shop, PalmPay." }
  ],
  quiz: [
    { q: "Rs 11,333 a month for 12 months on a Rs 100,000 phone means Rs 36,000 extra.", a: true, why: "Total Rs 136,000 — the monthly figure hides the extra." },
    { q: "A 0% instalment plan never costs anything extra.", a: false, why: "Trap #2 — 2.5% processing fee = Rs 2,500 on Rs 100,000." },
    { q: "The down payment does not count toward what the phone costs you.", a: false, why: "Trap #3 — Rs 30,000 down + Rs 95,900 repay = Rs 125,900 total." },
    { q: "Saving Rs 11,333 a month buys the Rs 100,000 phone in cash in 9 months.", a: true, why: "9 x Rs 11,333 = Rs 101,997 — and Rs 36,000 stays yours." },
    { q: "36% flat markup is the same as a 36% yearly interest rate.", a: false, why: "Trap #4 — flat % is charged on the full price the whole term." },
    { q: "Most Pakistanis can use the cheap 0% card plans.", a: false, why: "Only ~3.11m credit cards (end-2025) for ~128m adults." },
    { q: "Daraz PayLater's 3-month plan costs 30% extra (APR 120%).", a: true, why: "Trap #5 territory — Rs 130,000 total, late fee 5% capped Rs 800." },
    { q: "QistBazaar, Baadmay, Alif Shop and PalmPay are on SECP's Sep 2026 BNPL whitelist.", a: true, why: "Trap #8 — if a BNPL name is not listed, ask why before signing." }
  ],
  checklist: [
    "Ask for the total, not the monthly figure",
    "Add the down payment to the total",
    "Ask about processing, late and early-settlement fees",
    "Check the BNPL name on the SECP whitelist",
    "Compare the same phone across at least 3 plans",
    "Run the save-first test: could you save the qist instead?"
  ],
  facts: [
    "0% card plan, 6 mo: Rs 102,500 total (2.5% fee) — needs a credit card",
    "PriceOye/FinPro flat markup: 9% (3 mo), 18% (6), 27% (9), 36% (12)",
    "Oraan: 10.5% over 5 mo (Rs 110,500), 21% over 10 mo (Rs 121,000)",
    "JazzCash Yeylo: 15% over 60 days — Rs 115,000 total",
    "Daraz PayLater: 16% for 1 mo (APR 192%), 30% for 3 mo (APR 120%)",
    "Bank card instalments: HBL 24%/yr + Rs 1,200; UBL 29%/yr",
    "Early settlement: SCB Rs 1,000 or 5%; MCB Rs 1,200 or 6%",
    "Only ~3.11m credit cards (end-2025) vs ~128m adults — most have no card",
    "SECP BNPL whitelist (Sep 2026): QistBazaar, Baadmay, Alif Shop, PalmPay"
  ]
};
if (typeof module !== "undefined") module.exports = QistPakData;
