// The honest "is it really a deal" signal. It is computed from the two prices
// alone, so the label can never drift from the numbers on the card:
//   - an all-time low the source names stays an all-time low;
//   - otherwise the discount decides: half price or better is a deep cut,
//     30%+ is strong, 20%+ is good, anything smaller is a modest saving.
// A shallow discount is labelled modest even on a big-ticket item: the signal
// reads the percentage, not the dollar amount.

export function discountPercent(d) {
  if (!d.was || d.was <= d.price) return 0;
  return Math.round((1 - d.price / d.was) * 100);
}

export function savedDollars(d) {
  return Math.max(0, Math.round((d.was - d.price) * 100) / 100);
}

export function verdict(d) {
  const pct = discountPercent(d);
  if (d.low) return { key: "low", label: "All-time low" };
  if (pct >= 50) return { key: "deep", label: "Deep cut" };
  if (pct >= 30) return { key: "strong", label: "Strong deal" };
  if (pct >= 20) return { key: "good", label: "Good deal" };
  return { key: "modest", label: "Modest saving" };
}

export function checkedLabel(iso) {
  const date = new Date(iso);
  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
    timeZoneName: "short",
  });
}

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
}
