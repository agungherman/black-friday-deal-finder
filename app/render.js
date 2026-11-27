// HTML for the board and the deal pages. Every value that comes from the data
// is escaped before it reaches the page, and every price shown is computed
// from the deal itself, so the card can never disagree with the data file.

import { discountPercent, savedDollars, verdict, checkedLabel, money } from "./verdict.js";

const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function card(d) {
  const v = verdict(d);
  const note = d.note ? `<p class="note">${escape(d.note)}</p>` : "";
  return `<li class="card">
  <h2><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h2>
  <p class="meta"><span class="store">${escape(d.store)}</span><span class="category">${escape(d.category)}</span></p>
  <p class="prices"><span class="now">${money(d.price)}</span><span class="was">${money(d.was)}</span><span class="off">${discountPercent(d)}% off</span></p>
  <p class="save">You save ${money(savedDollars(d))}</p>
  <span class="verdict ${v.key}">${escape(v.label)}</span>
  <p class="checked">Checked ${checkedLabel(d.checked)} · ${escape(d.source)}</p>
  ${note}
  <a class="cta" href="${escape(d.url)}" rel="noopener">View at ${escape(d.store)}</a>
</li>`;
}

export function board(deals) {
  if (deals.length === 0) {
    return `<p class="empty">No deal matches those filters. Clear the search or pick another store or category.</p>`;
  }
  return `<ul class="grid">${deals.map(card).join("")}</ul>`;
}

export function dealPage(d) {
  const v = verdict(d);
  const note = d.note ? `<dt>Note</dt><dd>${escape(d.note)}</dd>` : "";
  return `<article class="detail">
  <p><a class="back" href="#/">&larr; All deals</a></p>
  <h1>${escape(d.title)}</h1>
  <p class="meta"><span class="store">${escape(d.store)}</span><span class="category">${escape(d.category)}</span></p>
  <p class="prices"><span class="now">${money(d.price)}</span><span class="was">${money(d.was)}</span><span class="off">${discountPercent(d)}% off</span></p>
  <p class="save">You save ${money(savedDollars(d))}</p>
  <p><span class="verdict ${v.key}">${escape(v.label)}</span></p>
  <dl>
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Sale price</dt><dd>${money(d.price)}</dd>
    <dt>Usual price</dt><dd>${money(d.was)}</dd>
    <dt>Discount</dt><dd>${discountPercent(d)}% off — ${escape(v.label)}</dd>
    <dt>Checked</dt><dd>${checkedLabel(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
    ${note}
  </dl>
  <p><a class="cta" href="${escape(d.url)}" rel="noopener">View it at ${escape(d.store)}</a></p>
</article>`;
}

export function notFound() {
  return `<article class="detail"><h1>Not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p></article>`;
}

export function summaryLine(deals) {
  const total = deals.reduce((sum, d) => sum + savedDollars(d), 0);
  const stores = [...new Set(deals.map((d) => d.store))];
  const lows = deals.filter((d) => d.low).length;
  return `<strong>${deals.length} deals</strong> · <strong>${stores.length} stores</strong> · ` +
    `<strong>${money(total)}</strong> total savings if you bought one of each · ` +
    `<strong>${lows} all-time low${lows === 1 ? "" : "s"}</strong> · all prices checked 27 Nov 2026`;
}
