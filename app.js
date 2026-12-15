// QistPak demo wiring. "Today" is pinned to 2026-12-15 so the sample
// story (Hamza, Rs 100,000 phone, Rs 11,333/mo, Rs 36,000 extra) stays stable.
(function () {
  var D = QistPakData, L = QistPakLogic;
  var TODAY = D.today; // "2026-12-15"
  function el(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function row(name, sub, val) {
    return '<div class="row"><div><span class="name">' + esc(name) + '</span>' +
      '<div class="sub">' + esc(sub) + '</div></div><div class="val">' + esc(val) + '</div></div>';
  }

  // Tabs
  var tabs = ["checker", "compare", "planner", "spotter"];
  tabs.forEach(function (t) {
    el("tab-" + t).addEventListener("click", function () {
      tabs.forEach(function (u) {
        el("section-" + u).style.display = u === t ? "" : "none";
        el("tab-" + u).className = "tab-btn" + (u === t ? " active" : "");
      });
    });
  });

  // Checker
  function renderCheck() {
    var r = L.check({
      cash: el("check-cash").value, monthly: el("check-monthly").value,
      months: el("check-months").value, down: el("check-down").value
    });
    var html = '<div class="hero"><p class="eyebrow">HONEST TOTAL · ' + esc(TODAY) + '</p>' +
      '<div class="big">' + L.rs(r.total) + ' total</div>' +
      '<p>' + L.rs(r.monthly) + ' a month x ' + r.months + ' months' +
      (r.down ? ' + ' + L.rs(r.down) + ' down' : '') +
      ' on a ' + L.rs(r.cash) + ' cash price — extra ' + L.rs(r.extra) +
      ' (' + r.pct + '%). Verdict: ' + esc(r.verdict) + '.</p></div>';
    html += [
      ["Cash price", "pay once, done", L.rs(r.cash)],
      ["Down payment", "counts toward the total", L.rs(r.down)],
      ["Monthly x months", L.rs(r.monthly) + " x " + r.months, L.rs(r.monthly * r.months)],
      ["Total you pay", "down + monthly x months", L.rs(r.total)],
      ["Extra over cash", r.pct + "% of the cash price", L.rs(r.extra)],
      ["Verdict", "published rates — confirm before buying", r.verdict]
    ].map(function (x) { return row(x[0], x[1], x[2]); }).join("");
    el("check-result").innerHTML = html;
    el("check-summary").textContent = "Hamza's quote: Rs 11,333 x 12 = Rs 135,996 by multiplication; the published total is Rs 136,000 (monthly figure rounded) — Rs 36,000 extra, +36%. 0% card plan total Rs 102,500, but Hamza has no card.";
  }
  el("check-btn").addEventListener("click", renderCheck);
  ["check-cash", "check-monthly", "check-months", "check-down"].forEach(function (id) {
    el(id).addEventListener("change", renderCheck);
  });

  // Compare
  function renderCompare() {
    var c = L.compare(D.plans);
    el("compare-list").innerHTML =
      '<div class="hero"><p class="eyebrow">SAME RS 100,000 PHONE · SORTED BY TOTAL</p>' +
      '<div class="big">' + L.rs(c.cheapest.total) + ' to ' + L.rs(c.priciest.total) + '</div>' +
      '<p>Cheapest: ' + esc(c.cheapest.name) + '. Priciest: ' + esc(c.priciest.name) +
      '. Spread: ' + L.rs(c.spread) + ' for the same phone.</p></div>' +
      c.sorted.map(function (p) {
        return '<div class="row"><div><span class="name">' + esc(p.name) + '</span>' +
          (p.tag ? '<span class="tag">' + esc(p.tag) + '</span>' : '') +
          '<div class="sub">' + esc(p.note) + ' · ' + L.rs(p.monthly) + '/mo x ' + p.payments +
          (p.down ? ' + ' + L.rs(p.down) + ' down' : '') + '</div></div>' +
          '<div class="val">' + L.rs(p.total) + '<div class="sub">extra ' + L.rs(p.extra) + '</div></div></div>';
      }).join("");
    el("compare-summary").textContent = "Published rates checked Sep-Dec 2026 for a Rs 100,000 phone — confirm before buying. QistBazaar no-card ladder (Rs 30,000 down): repay Rs 75,600 (3 mo), Rs 82,600 (6), Rs 89,600 (9), Rs 95,900 (12).";
  }

  // Save-first planner
  function renderPlan() {
    var r = L.savePlan({
      price: el("plan-price").value, saveMonthly: el("plan-save").value,
      qistMonthly: el("plan-qist-monthly").value, qistMonths: el("plan-qist-months").value
    });
    var html = '<div class="hero"><p class="eyebrow">SAVE-FIRST PLAN · SAMPLE</p>' +
      '<div class="big">' + r.monthsToCash + ' months, cash</div>' +
      '<p>Save ' + L.rs(r.saveMonthly) + ' a month: month ' + r.monthsToCash + ' holds ' +
      L.rs(r.savedAtCash) + ' — buy the ' + L.rs(r.price) + ' phone in cash, ' +
      r.monthsSooner + ' months sooner than the qist, and keep the extra.</p></div>';
    html += [
      ["Save monthly", "same habit as the qist", L.rs(r.saveMonthly)],
      ["Months to cash", "ceil(price / save monthly)", r.monthsToCash + " months"],
      ["Saved by then", "leftover " + L.rs(r.leftover), L.rs(r.savedAtCash)],
      ["Qist total", L.rs(r.qistMonthly) + " x " + r.qistMonths + " months", L.rs(r.qistTotal)],
      ["Qist extra", "what saving keeps in your pocket", L.rs(r.qistExtra)],
      ["Cash price", "pay once, own it fully", L.rs(r.price)]
    ].map(function (x) { return row(x[0], x[1], x[2]); }).join("");
    el("plan-result").innerHTML = html;
    el("plan-summary").textContent = "Hamza: save Rs 11,333/mo, cash in 9 months (Rs 101,997 saved), Rs 36,000 published extra kept. Or save Rs 8,334/mo for 12 months = Rs 100,008. No late fee, no early-settlement fee.";
  }
  el("plan-btn").addEventListener("click", renderPlan);
  ["plan-price", "plan-save", "plan-qist-monthly", "plan-qist-months"].forEach(function (id) {
    el(id).addEventListener("change", renderPlan);
  });

  // Spotter quiz + traps + checklist + facts
  function renderQuiz() {
    el("quiz-list").innerHTML = D.quiz.map(function (q, i) {
      return '<div class="quiz-item"><p><strong>' + (i + 1) + '.</strong> ' + esc(q.q) + '</p>' +
        '<label><input type="radio" name="quiz-' + i + '" id="quiz-' + i + '-true" value="true"> True</label> ' +
        '<label><input type="radio" name="quiz-' + i + '" id="quiz-' + i + '-false" value="false"> False</label></div>';
    }).join("");
  }
  el("quiz-btn").addEventListener("click", function () {
    var answers = D.quiz.map(function (_, i) {
      if (el("quiz-" + i + "-true").checked) return true;
      if (el("quiz-" + i + "-false").checked) return false;
      return null;
    });
    var r = L.scoreQuiz(D.quiz, answers);
    el("quiz-result").innerHTML = '<div class="hero"><p class="eyebrow">YOUR SCORE</p><div class="big">' + r.score + ' of ' + r.total + '</div><p>' +
      (r.score === r.total ? "You know all 8 traps. See the total, not the monthly." : "Check the traps below — each one hides inside a monthly figure.") + '</p></div>' +
      r.detail.map(function (d, i) {
        return row((i + 1) + ". " + (d.ok ? "Correct" : "Not quite"), d.why, "");
      }).join("");
  });
  el("flags-list").innerHTML = D.traps.map(function (t, i) {
    return row((i + 1) + ". " + t.title, t.fix, "");
  }).join("");
  function renderChecklist() {
    el("checklist-list").innerHTML = D.checklist.map(function (c, i) {
      return '<div class="check-item"><label><input type="checkbox" id="check-item-' + i + '"> ' + esc(c) + '</label></div>';
    }).join("");
    D.checklist.forEach(function (_, i) { el("check-item-" + i).addEventListener("change", updateChecklist); });
    updateChecklist();
  }
  function updateChecklist() {
    var done = 0;
    D.checklist.forEach(function (_, i) { if (el("check-item-" + i).checked) done++; });
    var p = L.progress(done, D.checklist.length);
    el("checklist-progress").textContent = p.done + " of " + p.total + " checks done (" + p.pct + "%).";
  }
  el("facts-strip").innerHTML = D.facts.map(function (f) {
    return '<div class="row"><div>' + esc(f) + '</div></div>';
  }).join("");

  el("reset-demo").addEventListener("click", function () {
    el("check-cash").value = "100000"; el("check-monthly").value = "11333";
    el("check-months").value = "12"; el("check-down").value = "0";
    el("plan-price").value = "100000"; el("plan-save").value = "11333";
    el("plan-qist-monthly").value = "11333"; el("plan-qist-months").value = "12";
    renderCheck(); renderCompare(); renderPlan(); renderQuiz(); renderChecklist();
    el("quiz-result").innerHTML = "";
  });

  renderCheck(); renderCompare(); renderPlan(); renderQuiz(); renderChecklist();
})();
