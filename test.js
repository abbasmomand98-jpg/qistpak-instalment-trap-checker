// QistPak unit tests — node test.js
const D = require("./data.js");
const L = require("./logic.js");
let n = 0;
function eq(actual, expected, msg) {
  n++;
  if (actual !== expected) { console.error("FAIL:", msg, "got", actual, "want", expected); process.exit(1); }
}
function ok(cond, msg) { n++; if (!cond) { console.error("FAIL:", msg); process.exit(1); } }

// Canonical published math (brief-verified, Rs 100,000 phone)
eq(D.canonical.cash, 100000, "cash 100,000");
eq(D.canonical.monthly, 11333, "monthly 11,333");
eq(D.canonical.months, 12, "12 months");
eq(D.canonical.total, 136000, "published total 136,000");
eq(D.canonical.extra, 36000, "published extra 36,000");
eq(D.canonical.pct, 36, "36% flat");
eq(D.canonical.total - D.canonical.cash, 36000, "total minus cash = extra");

// Checker: exact multiplication (monthly figure is seller-rounded)
const hamza = L.check({ cash: 100000, monthly: 11333, months: 12, down: 0 });
eq(hamza.total, 135996, "11,333 x 12 = 135,996 exact");
eq(hamza.extra, 35996, "exact extra 35,996 (~36,000 published)");
eq(hamza.pct, 36, "pct rounds to 36.0");
eq(hamza.verdict, "TRAP TERRITORY — SAVE FIRST", "Hamza verdict");
ok(Math.abs(hamza.total - D.canonical.total) <= 4, "rounding gap <= Rs 4");
const card = L.check({ cash: 100000, monthly: 17083, months: 6, down: 0 });
eq(card.total, 102498, "card exact total");
eq(card.pct, 2.5, "card pct 2.5");
eq(card.verdict, "CHEAP — SMALL FEE", "card verdict");
const qb = L.check({ cash: 100000, monthly: 7992, months: 12, down: 30000 });
eq(qb.total, 125904, "QistBazaar exact total with down");
eq(qb.extra, 25904, "QistBazaar exact extra ~25,900 published");
eq(qb.verdict, "EXPENSIVE — COMPARE FIRST", "QistBazaar verdict");
eq(L.check({ cash: 100000, monthly: 100000, months: 1, down: 0 }).verdict, "NO EXTRA — CASH PRICE", "cash verdict");
eq(L.check({ cash: 0, monthly: 0, months: 0, down: 0 }).verdict, "ENTER THE NUMBERS", "empty verdict");
eq(L.check({ cash: -5, monthly: -5, months: -5, down: -5 }).total, 0, "negatives clamped");
eq(L.check({ cash: 100000, monthly: 12100, months: 10, down: 0 }).total, 121000, "Oraan 10mo exact");
eq(L.check({ cash: 100000, monthly: 12100, months: 10, down: 0 }).verdict, "EXPENSIVE — COMPARE FIRST", "Oraan verdict 21%");
eq(L.check({ cash: 100000, monthly: 22100, months: 5, down: 0 }).extra, 10500, "Oraan 5mo extra");
eq(L.check({ cash: 100000, monthly: 38333, months: 3, down: 0 }).total, 114999, "Yeylo exact total ~115,000");

// Compare table integrity
eq(D.plans.length, 10, "10 plans");
for (const p of D.plans) {
  eq(p.total - 100000, p.extra, p.id + " extra = total - cash");
  ok(Math.abs(p.down + p.monthly * p.payments - p.total) <= 6, p.id + " monthly rounding gap small");
}
const cmp = L.compare(D.plans);
eq(cmp.cheapest.id, "card0", "cheapest is 0% card");
eq(cmp.cheapest.total, 102500, "cheapest total 102,500");
eq(cmp.priciest.id, "priceoye12", "priciest is PriceOye 12mo");
eq(cmp.priciest.total, 136000, "priciest total 136,000");
eq(cmp.spread, 33500, "spread 136,000-102,500");
for (let i = 1; i < cmp.sorted.length; i++) {
  ok(cmp.sorted[i].total >= cmp.sorted[i - 1].total, "sorted ascending " + i);
}
const byId = {}; D.plans.forEach(p => { byId[p.id] = p; });
eq(byId.priceoye3.extra, 9000, "PriceOye 3mo 9%");
eq(byId.priceoye6.extra, 18000, "PriceOye 6mo 18%");
eq(byId.priceoye9.extra, 27000, "PriceOye 9mo 27%");
eq(byId.oraan10.monthly, 12100, "Oraan monthly 12,100");
eq(byId.daraz3.total, 130000, "Daraz 3mo total 130,000");
eq(byId.qistbazaar12.down, 30000, "QistBazaar down 30,000");
eq(Math.round(25900 / 70000 * 100), 37, "extra is 37% of balance");

// QistBazaar ladder
eq(D.qistBazaarLadder.length, 4, "ladder 4 rungs");
for (const rung of D.qistBazaarLadder) {
  eq(30000 + rung.repay, rung.total, "ladder total " + rung.months + "mo");
  eq(rung.total - 100000, rung.extra, "ladder extra " + rung.months + "mo");
}
eq(D.qistBazaarLadder[3].repay, 95900, "12mo repay 95,900");
eq(D.qistBazaarLadder[0].repay, 75600, "3mo repay 75,600");

// Save-first planner
const plan = L.savePlan({ price: 100000, saveMonthly: 11333, qistMonthly: 11333, qistMonths: 12 });
eq(plan.monthsToCash, 9, "cash in 9 months");
eq(plan.savedAtCash, 101997, "9 x 11,333 = 101,997");
eq(plan.leftover, 1997, "leftover 1,997");
eq(plan.qistTotal, 135996, "qist exact total");
eq(plan.monthsSooner, 3, "3 months sooner");
const slow = L.savePlan({ price: 100000, saveMonthly: 8334, qistMonthly: 11333, qistMonths: 12 });
eq(slow.monthsToCash, 12, "8,334/mo cash in 12");
eq(slow.savedAtCash, 100008, "12 x 8,334 = 100,008");
eq(L.savePlan({ price: 100000, saveMonthly: 0, qistMonthly: 0, qistMonths: 0 }).monthsToCash, 0, "no saving, no plan");

// Data integrity
eq(D.today, "2026-12-15", "today pinned");
eq(D.persona.name, "Hamza Tariq", "persona name");
eq(D.persona.hasCard, false, "persona has no card");
eq(D.traps.length, 8, "8 traps");
eq(D.quiz.length, 8, "8 quiz");
eq(D.checklist.length, 6, "6 checks");
ok(D.facts.some(f => f.includes("3.11m")), "card scarcity fact");
ok(D.facts.some(f => f.includes("QistBazaar, Baadmay, Alif Shop, PalmPay")), "SECP whitelist fact");

// Quiz scoring
eq(L.scoreQuiz(D.quiz, D.quiz.map(q => q.a)).score, 8, "quiz all right");
eq(L.scoreQuiz(D.quiz, D.quiz.map(q => !q.a)).score, 0, "quiz all wrong");
eq(L.scoreQuiz(D.quiz, D.quiz.map(() => null)).score, 0, "quiz unanswered");
for (let i = 0; i < 8; i++) {
  const ans = D.quiz.map(q => q.a); ans[i] = !ans[i];
  eq(L.scoreQuiz(D.quiz, ans).score, 7, "quiz one wrong " + i);
}

// Rupee formatting
eq(L.rs(100000), "Rs 100,000", "rs 100000");
eq(L.rs(11333), "Rs 11,333", "rs 11333");
eq(L.rs(36000), "Rs 36,000", "rs 36000");
eq(L.rs(136000), "Rs 136,000", "rs 136000");
eq(L.rs(0), "Rs 0", "rs 0");

// Progress
for (let done = 0; done <= 6; done++) {
  const p = L.progress(done, 6);
  eq(p.done, done, "progress done"); eq(p.pct, Math.round(done / 6 * 100), "progress pct");
}
eq(L.progress(0, 0).pct, 0, "progress empty");

console.log(n + " unit assertions passed");
