// QistPak DOM smoke test — fake DOM, node dom-smoke.js
const fs = require("fs");
let n = 0;
function ok(cond, msg) { n++; if (!cond) { console.error("FAIL:", msg); process.exit(1); } }
function has(id, s, msg) { ok(els[id].innerHTML.includes(s) || els[id].textContent.includes(s), msg + " (missing: " + s + ")"); }

class El {
  constructor(tag) {
    this.tagName = tag; this.children = []; this.style = {}; this.className = "";
    this._innerHTML = ""; this.textContent = ""; this.value = ""; this.checked = false;
    this.selected = false; this.listeners = {};
  }
  set innerHTML(v) {
    this._innerHTML = v;
    const re = /id="([^"]+)"/g; let m;
    while ((m = re.exec(v))) { if (!els[m[1]]) els[m[1]] = new El("div"); }
  }
  get innerHTML() { return this._innerHTML; }
  appendChild(c) {
    this.children.push(c);
    if (c.selected) this.value = c.value;
    if (!this.value) this.value = c.value;
    return c;
  }
  addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); }
  dispatch(ev) { (this.listeners[ev] || []).forEach(fn => fn()); }
}

const html = fs.readFileSync(__dirname + "/index.html", "utf8");
const els = {};
let m; const idRe = /id="([^"]+)"/g;
while ((m = idRe.exec(html))) els[m[1]] = new El("div");
ok(Object.keys(els).length >= 20, "index.html exposes ids");
// Seed input values the way a browser would from value= attributes
const valRe = /id="([^"]+)"[^>]*value="([^"]*)"/g;
while ((m = valRe.exec(html))) els[m[1]].value = m[2];

global.document = {
  getElementById: id => { if (!els[id]) els[id] = new El("div"); return els[id]; },
  createElement: tag => new El(tag)
};
global.QistPakData = require("./data.js");
global.QistPakLogic = require("./logic.js");
require("./app.js");

// Initial checker render: Hamza canonical figures
has("check-result", "Rs 135,996 total", "exact multiplied total");
has("check-result", "TRAP TERRITORY", "trap verdict");
has("check-result", "36%", "extra percentage");
has("check-summary", "Rs 136,000", "published total in summary");
has("check-summary", "Rs 36,000 extra", "published extra in summary");
has("check-summary", "Rs 102,500", "card plan in summary");

// Change inputs to the 0% card plan -> CHEAP
els["check-monthly"].value = "17083"; els["check-months"].value = "6";
els["check-btn"].dispatch("click");
has("check-result", "CHEAP", "card plan cheap verdict");
has("check-result", "Rs 102,498 total", "card exact total");
// QistBazaar no-card with down payment
els["check-monthly"].value = "7992"; els["check-months"].value = "12"; els["check-down"].value = "30000";
els["check-btn"].dispatch("click");
has("check-result", "Rs 125,904 total", "QistBazaar total with down");
has("check-result", "EXPENSIVE", "QistBazaar verdict");

// Compare: cheapest first, priciest last, spread shown
has("compare-list", "Rs 102,500 to Rs 136,000", "compare range");
has("compare-list", "Rs 33,500", "compare spread");
has("compare-list", "CHEAPEST", "cheapest tag");
has("compare-list", "QistBazaar", "no-card plan listed");
has("compare-summary", "Rs 95,900", "ladder in summary");
ok(els["compare-list"].innerHTML.indexOf("0% card") < els["compare-list"].innerHTML.indexOf("PriceOye/FinPro, 12 mo"), "sorted cheapest before priciest");

// Planner: 9 months cash, Rs 101,997
has("plan-result", "9 months, cash", "planner headline");
has("plan-result", "Rs 101,997", "saved by month 9");
has("plan-summary", "Rs 8,334", "slow-save alternative");
els["plan-save"].value = "8334"; els["plan-btn"].dispatch("click");
has("plan-result", "12 months, cash", "slow plan 12 months");
has("plan-result", "Rs 100,008", "slow plan saved");

// Spotter: traps, facts, checklist, quiz all-correct
has("flags-list", "Monthly-only headline", "trap 1");
has("flags-list", "SECP whitelist", "trap 8");
has("facts-strip", "3.11m", "card scarcity fact");
has("checklist-progress", "0 of 6", "checklist start");
els["check-item-0"].checked = true; els["check-item-0"].dispatch("change");
has("checklist-progress", "1 of 6", "checklist progress");
const D = global.QistPakData;
D.quiz.forEach((q, i) => { els["quiz-" + i + (q.a ? "-true" : "-false")].checked = true; });
els["quiz-btn"].dispatch("click");
has("quiz-result", "8 of 8", "quiz perfect score");
has("quiz-result", "See the total", "quiz reward line");

// Tabs switch sections
els["tab-compare"].dispatch("click");
ok(els["section-compare"].style.display === "", "compare visible");
ok(els["section-checker"].style.display === "none", "checker hidden");
ok(els["tab-compare"].className.includes("active"), "compare tab active");
els["tab-spotter"].dispatch("click");
ok(els["section-spotter"].style.display === "", "spotter visible");
els["tab-checker"].dispatch("click");
ok(els["section-checker"].style.display === "", "checker visible again");

// Reset restores defaults
els["reset-demo"].dispatch("click");
has("check-result", "Rs 135,996 total", "reset checker");
has("plan-result", "9 months, cash", "reset planner");
ok(els["quiz-result"].innerHTML === "", "reset quiz cleared");

// HTML honesty + structure
["SAMPLE DATA", "confirm the total before buying", "unofficial", "abbasmomand98@gmail.com",
 "Rs 11,333 a month", "not financial advice"].forEach(s => ok(html.includes(s), "html contains " + s));
["data.js", "logic.js", "app.js", "style.css"].forEach(f => ok(html.includes(f), "html loads " + f));

console.log(n + " DOM assertions passed");
