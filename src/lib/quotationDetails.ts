// The detailed lines of a Quotation, written as bullets under an invoice line's description (for an older invoice
// whose line carries one heading and one total). Text only; nothing here touches amounts.

export type QuotationDetailSource = {
  id: string;
  description: string;
  qty: number | string;
  unit: string | null;
  rate: number | string;
  amount?: number | string | null;
};

const num = (v: number | string | null | undefined) => Number(v ?? 0) || 0;

function fmt(n: number): string {
  return n.toLocaleString("en-PK", { maximumFractionDigits: 2 });
}

/** The quotation item's text on one line: its title and its notes joined by spaces. */
export function detailText(description: string): string {
  return description
    .split("\n")
    .map((x) => x.trim())
    .filter(Boolean)
    .join(" ");
}

/** "1 JOB × 318,000 = 318,000" */
export function detailFigures(l: Pick<QuotationDetailSource, "qty" | "unit" | "rate" | "amount">): string {
  const qty = num(l.qty);
  const rate = num(l.rate);
  const amount = l.amount === undefined || l.amount === null ? Math.round(qty * rate * 100) / 100 : num(l.amount);
  return `${fmt(qty)}${l.unit ? ` ${l.unit}` : ""} × ${fmt(rate)} = ${fmt(amount)}`;
}

/** One bullet line: "• <text> — 1 JOB × 318,000 = 318,000" */
export function detailBullet(l: QuotationDetailSource): string {
  return `• ${detailText(l.description)} — ${detailFigures(l)}`;
}
