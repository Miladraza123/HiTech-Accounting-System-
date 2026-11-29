"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { changePurchaseOrderTypeAction } from "@/app/actions/purchaseOrders";

type PoType = "direct" | "stock" | "general";

const LABEL: Record<PoType, string> = { direct: "Direct (Client Order)", stock: "Stock", general: "General" };
const INFO: Record<PoType, string> = {
  stock: "Material goes into a warehouse's stock. Needs a warehouse.",
  direct: "Bought for a client order, delivered straight to the client (not stock). Needs a Sales Order.",
  general: "An expense purchase: nothing goes into stock.",
};

/**
 * For a Confirmed Purchase Order that has no receiving and no bill yet: switch its Purchase Type
 * (General / Stock / Direct) if it was picked wrongly. The page only shows this card when that is allowed,
 * and the database refuses it otherwise.
 */
export function ChangePoTypeCard({
  poId,
  currentType,
  warehouses,
  salesOrders,
}: {
  poId: string;
  currentType: PoType;
  warehouses: { id: string; name: string }[];
  salesOrders: { id: string; so_no: string; client_po_number: string | null; client: string | null }[];
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const options = (["stock", "direct", "general"] as PoType[]).filter((t) => t !== currentType);
  const [newType, setNewType] = useState<PoType>(options[0]);
  const [warehouseId, setWarehouseId] = useState(warehouses.length === 1 ? warehouses[0].id : "");
  const [soId, setSoId] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function save() {
    setError(null);
    if (newType === "stock" && !warehouseId) {
      setError("Choose a warehouse.");
      return;
    }
    if (newType === "direct" && !soId) {
      setError("Choose the Sales Order (client order).");
      return;
    }
    startTransition(async () => {
      try {
        const res = await changePurchaseOrderTypeAction({
          purchase_order_id: poId,
          new_type: newType,
          warehouse_id: newType === "stock" ? warehouseId : null,
          linked_sales_order_id: newType === "direct" ? soId : null,
        });
        if (res.error) setError(res.error);
        else {
          setOpen(false);
          router.refresh();
        }
      } catch {
        setError("Could not save. Check your connection and try again.");
      }
    });
  }

  if (!open) {
    return (
      <div className="flex items-center gap-2 text-xs text-ink-soft">
        <span>
          Purchase Type: <span className="font-medium text-ink">{LABEL[currentType]}</span>
        </span>
        <button type="button" onClick={() => setOpen(true)} className="text-accent-ink underline underline-offset-2">
          Change type
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-line bg-surface p-4 space-y-3 max-w-xl">
      <div>
        <h2 className="text-sm font-semibold text-ink">Change Purchase Type</h2>
        <p className="text-xs text-ink-faint">
          Now: {LABEL[currentType]}. Possible only while nothing has been received or billed on this Purchase Order.
        </p>
      </div>
      <div className="space-y-1.5">
        {options.map((t) => (
          <label key={t} className="flex items-start gap-2 text-sm">
            <input type="radio" name="po-type" checked={newType === t} onChange={() => setNewType(t)} className="mt-1" />
            <span>
              <span className="font-medium text-ink">{LABEL[t]}</span>
              <span className="block text-xs text-ink-faint">{INFO[t]}</span>
            </span>
          </label>
        ))}
      </div>
      {newType === "stock" && (
        <label className="block space-y-1">
          <span className="text-xs font-medium text-ink-soft">Warehouse *</span>
          <select value={warehouseId} onChange={(e) => setWarehouseId(e.target.value)} className="input">
            <option value="">— Select —</option>
            {warehouses.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name}
              </option>
            ))}
          </select>
        </label>
      )}
      {newType === "direct" && (
        <label className="block space-y-1">
          <span className="text-xs font-medium text-ink-soft">Sales Order (Client Order) *</span>
          <select value={soId} onChange={(e) => setSoId(e.target.value)} className="input">
            <option value="">— Select —</option>
            {salesOrders.map((so) => (
              <option key={so.id} value={so.id}>
                {so.so_no} — {so.client} (PO: {so.client_po_number})
              </option>
            ))}
          </select>
        </label>
      )}
      {error && <p className="text-xs text-bad">{error}</p>}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setOpen(false)}
          disabled={pending}
          className="rounded-md border border-line-strong bg-bg px-3 py-1.5 text-xs text-ink hover:bg-surface-2 transition disabled:opacity-60"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={save}
          disabled={pending}
          className="rounded-md bg-accent px-3 py-1.5 text-xs font-medium text-white hover:opacity-90 transition disabled:opacity-60"
        >
          {pending ? "Saving…" : `Change to ${LABEL[newType]}`}
        </button>
      </div>
    </div>
  );
}
