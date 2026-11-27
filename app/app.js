// The board's wiring: hash routes, search, and filters by category, store and
// discount, with sorting. The list re-renders on every keystroke and every
// filter change; the detail pages live on #/deal/<id> routes.
//
//   #/            the board, with search and filters
//   #/deal/<id>   one deal, with its store link and check details
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals } from "./deals.js";
import { board, dealPage, notFound, summaryLine } from "./render.js";
import { discountPercent, savedDollars } from "./verdict.js";

const app = document.getElementById("app");
const summary = document.getElementById("summary");

const CATEGORIES = [...new Set(deals.map((d) => d.category))].sort();
const STORES = [...new Set(deals.map((d) => d.store))].sort();

const state = {
  query: "",
  category: "All",
  store: "All",
  minOff: 0,
  sort: "discount",
};

// A filtered board can be linked to: ?q=headphones&store=Best+Buy&
// category=Audio&minoff=50&sort=saving. Unknown values fall back to the
// defaults, so a bad link never breaks the board.
function readLinkParams() {
  const params = new URLSearchParams(location.search);
  const q = params.get("q");
  if (q) state.query = q;
  const category = params.get("category");
  if (category && (category === "All" || CATEGORIES.includes(category))) state.category = category;
  const store = params.get("store");
  if (store && (store === "All" || STORES.includes(store))) state.store = store;
  const minOff = Number(params.get("minoff"));
  if ([0, 20, 30, 40, 50].includes(minOff)) state.minOff = minOff;
  const sort = params.get("sort");
  if (["discount", "saving", "price-asc", "price-desc"].includes(sort)) state.sort = sort;
}
readLinkParams();

function option(value, label, selected) {
  // Values arrive as strings from the markup and as numbers from state
  // (minOff), so compare them as strings or the selected option never shows.
  return `<option value="${value}"${String(value) === String(selected) ? " selected" : ""}>${label}</option>`;
}

function controls() {
  const chips = CATEGORIES.map(
    (c) =>
      `<button class="chip" type="button" data-category="${c}" aria-pressed="${state.category === c}">${c}</button>`,
  ).join("");
  return `<div class="controls">
    <input type="search" id="q" placeholder="Search deals, stores, categories…" value="${state.query.replace(/"/g, "&quot;")}" aria-label="Search deals">
    <select id="store" aria-label="Filter by store">
      ${option("All", "All stores", state.store)}
      ${STORES.map((s) => option(s, s, state.store)).join("")}
    </select>
    <select id="minoff" aria-label="Minimum discount">
      ${option("0", "Any discount", state.minOff)}
      ${option("20", "20% off or more", state.minOff)}
      ${option("30", "30% off or more", state.minOff)}
      ${option("40", "40% off or more", state.minOff)}
      ${option("50", "50% off or more", state.minOff)}
    </select>
    <select id="sort" aria-label="Sort deals">
      ${option("discount", "Biggest discount", state.sort)}
      ${option("saving", "Biggest saving ($)", state.sort)}
      ${option("price-asc", "Price: low to high", state.sort)}
      ${option("price-desc", "Price: high to low", state.sort)}
    </select>
  </div>
  <div class="chips" role="group" aria-label="Filter by category">
    <button class="chip" type="button" data-category="All" aria-pressed="${state.category === "All"}">All</button>
    ${chips}
  </div>
  <p class="count" id="count"></p>`;
}

function applyFilters() {
  const q = state.query.trim().toLowerCase();
  let shown = deals.filter((d) => {
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (discountPercent(d) < state.minOff) return false;
    if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    return true;
  });
  const byDiscount = (a, b) => discountPercent(b) - discountPercent(a) || savedDollars(b) - savedDollars(a);
  const bySaving = (a, b) => savedDollars(b) - savedDollars(a) || discountPercent(b) - discountPercent(a);
  if (state.sort === "discount") shown.sort(byDiscount);
  else if (state.sort === "saving") shown.sort(bySaving);
  else if (state.sort === "price-asc") shown.sort((a, b) => a.price - b.price);
  else shown.sort((a, b) => b.price - a.price);
  return shown;
}

function renderBoard() {
  window.__shotReady = false;
  document.title = "The Friday Ledger — Real Black Friday Deals, Checked";
  summary.innerHTML = summaryLine(deals);
  app.innerHTML = controls() + `<div id="list">${board(applyFilters())}</div>`;
  const count = document.getElementById("count");
  const list = document.getElementById("list");
  const update = () => {
    list.innerHTML = board(applyFilters());
    const n = applyFilters().length;
    count.textContent = `Showing ${n} of ${deals.length} deals`;
  };
  count.textContent = `Showing ${applyFilters().length} of ${deals.length} deals`;
  document.getElementById("q").addEventListener("input", (e) => {
    state.query = e.target.value;
    update();
  });
  document.getElementById("store").addEventListener("change", (e) => {
    state.store = e.target.value;
    update();
  });
  document.getElementById("minoff").addEventListener("change", (e) => {
    state.minOff = Number(e.target.value);
    update();
  });
  document.getElementById("sort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    update();
  });
  app.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.category = chip.dataset.category;
      app.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
      update();
    });
  });
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function render() {
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    window.__shotReady = false;
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | The Friday Ledger`;
    summary.innerHTML = summaryLine(deals);
    app.innerHTML = found ? dealPage(found) : notFound();
    window.scrollTo(0, 0);
    window.__shotReady = true;
  } else {
    renderBoard();
  }
}

window.addEventListener("hashchange", render);
render();
