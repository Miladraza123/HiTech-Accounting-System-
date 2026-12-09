"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { updateInvoiceLineDescriptionAction } from "@/app/actions/invoices";
import { detailBullet, detailFigures, detailText, type QuotationDetailSource } from "@/lib/quotationDetails";

/**
 * For an invoice made before the quotation's items were kept on the order: pick an invoice line and the quotation
 * items to write under its description (one bullet each, with their quantity, unit and rate). Text only: the line's
 * amounts, the totals and the accounts are not touched. Only offered while the invoice is Posted.
 */
export function InvoiceQuotationDetails({
  invoiceId,
  lines,
  quotationLines,
}: {
  invoiceId: string;
  lines: { id: string; description: string }[];
  quotationLines: QuotationDetailSource[];
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [lineId, setLineId] = useState(lines[0]?.id ?? "");
  const [ids, setIds] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  if (!lines.length || !quotationLines.length) return null;

  const line = lines.find((l) => l.id === lineId) ?? lines[0];

  function apply() {
    setError(null);
    const chosen = quotationLines.filter((q) => ids.includes(q.id));
    if (!chosen.length) return setError("Tick at least one item.");
    const existing = line.description;
    const fresh = chosen.map(detailBullet).filter((b) => !existing.includes(b));
    if (!fresh.length) return setError("These items are already written in this description.");
    startTransition(async () => {
      try {
        const res = await updateInvoiceLineDescriptionAction(line.id, invoiceId, `${existing.trimEnd()}\n${fresh.join("\n")}`);
        if (res.error) setError(res.error);
        else {
          setOpen(false);
          setIds([]);
          router.refresh();
        }
      } catch {
        setError("Could not save. Check your connection and try again.");
      }
    });
  }

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className="text-xs text-accent-ink underline underline-offset-2">
        Add quotation details
      </button>
    );
  }

  return (
    <div className="space-y-2 rounded-md border border-line bg-surface p-3">
      <p className="text-xs font-semibold text-ink">Add quotation details to a line</p>
      {lines.length > 1 && (
        <label className="block space-y-1">
          <span className="text-[11px] text-ink-faint">Invoice line</span>
          <select value={line.id} onChange={(e) => setLineId(e.target.value)} className="input !py-1 text-xs">
            {lines.map((l, i) => (
              <option key={l.id} value={l.id}>
                {i + 1}. {detailText(l.description).slice(0, 70)}
              </option>
            ))}
          </select>
        </label>
      )}
      <ul className="space-y-1">
        {quotationLines.map((q) => (
          <li key={q.id}>
            <label className="flex items-start gap-2 text-xs">
              <input type="checkbox" className="mt-0.5" checked={ids.includes(q.id)} onChange={(e) => setIds(e.target.checked ? [...ids, q.id] : ids.filter((x) => x !== q.id))} />
              <span className="min-w-0">
                <span className="text-ink">{detailText(q.description)}</span>
                <span className="ml-1 whitespace-nowrap text-ink-faint tabular">{detailFigures(q)}</span>
              </span>
            </label>
          </li>
        ))}
      </ul>
      <p className="text-[11px] text-ink-faint">Written under the line&apos;s description as bullets. Amounts and totals do not change; you can still edit the description.</p>
      {error && <p className="text-xs text-bad">{error}</p>}
      <div className="flex gap-2">
        <button type="button" onClick={apply} disabled={pending} className="rounded-md bg-accent px-3 py-1.5 text-xs font-medium text-white hover:opacity-90 transition disabled:opacity-60">
          {pending ? "Saving…" : "Add to description"}
        </button>
        <button type="button" onClick={() => setOpen(false)} disabled={pending} className="rounded-md border border-line-strong bg-bg px-3 py-1.5 text-xs text-ink hover:bg-surface-2 transition">
          Cancel
        </button>
      </div>
    </div>
  );
}
