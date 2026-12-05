"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { addOrderCostAction, deleteOrderCostAction, updateOrderCostAction } from "@/app/actions/orderCosts";
import { karachiToday } from "@/lib/karachiTime";
import { DEFAULT_COST_LABELS, labelSuggestions, parseCostAmount, totalOtherCost, type OtherCost } from "@/lib/otherCosts";

function rs(n: number) {
  return n.toLocaleString("en-PK", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
}

/**
 * Costs written by hand against a Sales Order or a Service Job (labour charges, petrol, ...): a label, an amount and a
 * date each, as many as needed, editable and removable. Costing only; nothing is posted to the accounts.
 */
export function OtherCostsEditor({
  owner,
  entries,
  canEdit,
}: {
  owner: { sales_order_id: string } | { service_job_id: string };
  entries: OtherCost[];
  canEdit: boolean;
}) {
  const router = useRouter();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [label, setLabel] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(karachiToday());
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const suggestions = [...new Set([...labelSuggestions(entries), ...DEFAULT_COST_LABELS])];
  const listId = "other-cost-labels";

  function reset() {
    setEditingId(null);
    setLabel("");
    setAmount("");
    setDate(karachiToday());
    setError(null);
  }

  function startEdit(e: OtherCost) {
    setEditingId(e.id);
    setLabel(e.label);
    setAmount(String(e.amount));
    setDate(e.cost_date);
    setError(null);
  }

  function save() {
    setError(null);
    const parsed = parseCostAmount(amount);
    if (!label.trim()) return setError("Write what the cost is (for example Labour charges).");
    if (parsed === undefined) return setError("Enter an amount above zero (up to 2 decimals).");
    if (!date) return setError("Choose the date.");
    startTransition(async () => {
      try {
        const res = editingId
          ? await updateOrderCostAction({ ...owner, id: editingId, label: label.trim(), amount: parsed, cost_date: date })
          : await addOrderCostAction({ ...owner, label: label.trim(), amount: parsed, cost_date: date });
        if (res.error) setError(res.error);
        else {
          reset();
          router.refresh();
        }
      } catch {
        setError("Could not save. Check your connection and try again.");
      }
    });
  }

  function remove(e: OtherCost) {
    if (!window.confirm(`Delete "${e.label}" (${rs(e.amount)})?`)) return;
    startTransition(async () => {
      const res = await deleteOrderCostAction({ ...owner, id: e.id });
      if (res.error) setError(res.error);
      else router.refresh();
    });
  }

  return (
    <div className="space-y-2 border-t border-line pt-3">
      <div>
        <h3 className="text-xs font-semibold text-ink">Other Costs</h3>
        <p className="text-[11px] text-ink-faint">Written by hand; not posted to the accounts</p>
      </div>

      {entries.length > 0 ? (
        <ul className="divide-y divide-line rounded-md border border-line text-sm">
          {entries.map((e) => (
            <li key={e.id} className="px-2.5 py-1.5">
              <div className="flex items-start justify-between gap-2">
                <span className="min-w-0 break-words text-ink">{e.label}</span>
                <span className="shrink-0 tabular text-ink">{rs(e.amount)}</span>
              </div>
              <div className="mt-0.5 flex items-center justify-between gap-2 text-[11px]">
                <span className="text-ink-faint tabular">{e.cost_date}</span>
                {canEdit && (
                  <span className="flex shrink-0 gap-3">
                    <button type="button" onClick={() => startEdit(e)} disabled={pending} className="text-accent-ink underline underline-offset-2">
                      Edit
                    </button>
                    <button type="button" onClick={() => remove(e)} disabled={pending} className="text-bad underline underline-offset-2">
                      Delete
                    </button>
                  </span>
                )}
              </div>
            </li>
          ))}
          <li className="flex items-center justify-between bg-surface-2 px-2.5 py-1.5 text-sm font-medium">
            <span>Total other costs</span>
            <span className="tabular">{rs(totalOtherCost(entries))}</span>
          </li>
        </ul>
      ) : (
        <p className="text-xs text-ink-faint">No other costs written yet.</p>
      )}

      {canEdit && (
        <div className="space-y-1.5 rounded-md bg-surface-2 p-2.5">
          <p className="text-[11px] font-medium text-ink-soft">{editingId ? "Change this cost" : "Add a cost"}</p>
          <div className="grid grid-cols-1 gap-2">
            <input value={label} onChange={(e) => setLabel(e.target.value)} list={listId} placeholder="e.g. Labour charges" maxLength={120} className="input !py-1 text-xs min-w-0 w-full" />
            <datalist id={listId}>
              {suggestions.map((s) => (
                <option key={s} value={s} />
              ))}
            </datalist>
            <input value={amount} onChange={(e) => setAmount(e.target.value)} inputMode="decimal" placeholder="Amount" className="input !py-1 text-xs tabular min-w-0 w-full" />
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="input !py-1 text-xs min-w-0 w-full" />
          </div>
          {error && <p className="text-xs text-bad">{error}</p>}
          <div className="flex gap-2">
            <button type="button" onClick={save} disabled={pending} className="rounded-md bg-accent px-3 py-1.5 text-xs font-medium text-white hover:opacity-90 transition disabled:opacity-60">
              {pending ? "Saving…" : editingId ? "Save change" : "Add cost"}
            </button>
            {editingId && (
              <button type="button" onClick={reset} disabled={pending} className="rounded-md border border-line-strong bg-bg px-3 py-1.5 text-xs text-ink hover:bg-surface-2 transition">
                Cancel
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
