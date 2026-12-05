// Pure helpers for the "Other Costs" a user writes against a Sales Order or a Service Job (labour, petrol, ...).

export type OtherCost = { id: string; label: string; amount: number; cost_date: string };

/** Sum of the entries, rounded to the paisa. */
export function totalOtherCost(entries: { amount: number }[]): number {
  return Math.round(entries.reduce((t, e) => t + Number(e.amount || 0), 0) * 100) / 100;
}

/** Parse a typed amount: a number above zero, at most 2 decimals; undefined when it is not valid. */
export function parseCostAmount(text: string): number | undefined {
  const t = text.replace(/,/g, "").trim();
  if (!t || !/^\d+(\.\d{1,2})?$/.test(t)) return undefined;
  const n = Number(t);
  return n > 0 ? n : undefined;
}

/** Labels already used (most used first), for the label suggestions. */
export function labelSuggestions(entries: { label: string }[]): string[] {
  const count = new Map<string, number>();
  for (const e of entries) {
    const key = e.label.trim();
    if (key) count.set(key, (count.get(key) ?? 0) + 1);
  }
  return [...count.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([l]) => l);
}

export const DEFAULT_COST_LABELS = ["Labour charges", "Petrol", "Transport", "Food"];
