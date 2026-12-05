// What a customer's open Sales Orders still have to be invoiced for. Informational only: nothing here touches the accounts.

export type OrderLineForUninvoiced = { ordered_qty: number | string; invoiced_qty: number | string; rate: number | string; tax_pct: number | string };
export type OrderForUninvoiced = {
  id: string;
  so_no: string;
  client_po_number: string | null;
  po_date: string | null;
  status: string;
  lines: OrderLineForUninvoiced[];
};
export type UninvoicedOrder = {
  id: string;
  so_no: string;
  client_po_number: string | null;
  po_date: string | null;
  order_total: number;
  invoiced_total: number;
  remaining_total: number;
};

const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

/** A line's value with GST for `qty` units: the amount rounded to the paisa, plus its GST rounded the same way. */
export function lineValueWithGst(qty: number, rate: number, taxPct: number): number {
  const amount = round2(qty * rate);
  return round2(amount + round2((amount * taxPct) / 100));
}

/**
 * Open orders (not Cancelled / Closed) that still have quantity not invoiced, newest first.
 * Remaining = (ordered - invoiced quantity) x rate with GST, so a part-invoiced order shows only what is left.
 */
export function uninvoicedOrders(orders: OrderForUninvoiced[]): UninvoicedOrder[] {
  const out: UninvoicedOrder[] = [];
  for (const o of orders) {
    if (o.status === "Cancelled" || o.status === "Closed") continue;
    let total = 0;
    let remaining = 0;
    for (const l of o.lines) {
      const ordered = Number(l.ordered_qty) || 0;
      const left = Math.max(0, ordered - (Number(l.invoiced_qty) || 0));
      const rate = Number(l.rate) || 0;
      const tax = Number(l.tax_pct) || 0;
      total += lineValueWithGst(ordered, rate, tax);
      remaining += lineValueWithGst(left, rate, tax);
    }
    total = round2(total);
    remaining = round2(remaining);
    if (remaining <= 0.005) continue;
    out.push({
      id: o.id,
      so_no: o.so_no,
      client_po_number: o.client_po_number,
      po_date: o.po_date,
      order_total: total,
      invoiced_total: round2(total - remaining),
      remaining_total: remaining,
    });
  }
  return out.sort((a, b) => (b.po_date ?? "").localeCompare(a.po_date ?? "") || b.so_no.localeCompare(a.so_no));
}

export function totalRemaining(rows: { remaining_total: number }[]): number {
  return round2(rows.reduce((t, r) => t + r.remaining_total, 0));
}
