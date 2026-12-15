// QistPak pure logic — no DOM, unit-testable in Node.
const QistPakLogic = (() => {
  function rs(n) { return "Rs " + Number(n).toLocaleString("en-US"); }
  function num(v) { return Math.max(0, Number(v) || 0); }

  // The trap checker: cash price + monthly + months + down payment in,
  // honest total / extra / percentage out.
  function check(input) {
    const cash = num(input.cash), monthly = num(input.monthly);
    const months = Math.max(0, Math.round(num(input.months)));
    const down = num(input.down);
    const total = down + monthly * months;
    const extra = total - cash;
    const pct = cash ? Math.round((extra / cash) * 1000) / 10 : 0;
    const verdict = !cash || !months ? "ENTER THE NUMBERS"
      : extra <= 0 ? "NO EXTRA — CASH PRICE"
      : pct <= 3 ? "CHEAP — SMALL FEE"
      : pct <= 12 ? "FAIR — KNOW THE EXTRA"
      : pct <= 30 ? "EXPENSIVE — COMPARE FIRST"
      : "TRAP TERRITORY — SAVE FIRST";
    return { cash, monthly, months, down, total, extra, pct, verdict };
  }

  // Plans sorted by what you actually pay in total, cheapest first.
  function compare(plans) {
    const sorted = plans.slice().sort((a, b) => a.total - b.total);
    return {
      sorted,
      cheapest: sorted[0] || null,
      priciest: sorted[sorted.length - 1] || null,
      spread: sorted.length ? sorted[sorted.length - 1].total - sorted[0].total : 0
    };
  }

  // Save-first planner: save the qist amount instead of paying it.
  function savePlan(input) {
    const price = num(input.price), saveMonthly = num(input.saveMonthly);
    const qistMonthly = num(input.qistMonthly);
    const qistMonths = Math.max(0, Math.round(num(input.qistMonths)));
    const qistTotal = qistMonthly * qistMonths;
    const monthsToCash = saveMonthly ? Math.ceil(price / saveMonthly) : 0;
    const savedAtCash = saveMonthly * monthsToCash;
    return {
      price, saveMonthly, qistMonthly, qistMonths, qistTotal,
      qistExtra: qistTotal - price,
      monthsToCash, savedAtCash,
      leftover: savedAtCash - price,
      monthsSooner: qistMonths - monthsToCash
    };
  }

  function scoreQuiz(quiz, answers) {
    let score = 0; const detail = quiz.map((item, i) => {
      const ok = answers[i] === item.a; if (ok) score++;
      return { ok, why: item.why };
    });
    return { score, total: quiz.length, detail };
  }
  function progress(done, totalItems) {
    return { done, total: totalItems, pct: totalItems ? Math.round(done / totalItems * 100) : 0 };
  }
  return { rs, check, compare, savePlan, scoreQuiz, progress };
})();
if (typeof module !== "undefined") module.exports = QistPakLogic;
