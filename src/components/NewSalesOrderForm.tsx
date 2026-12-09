"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createSalesOrderAction, type SalesOrderLineInput } from "@/app/actions/salesOrders";
import { QuotationLineEditor, blankLine, type EditableLine , type LineItem} from "@/components/QuotationLineEditor";
import { useItemCatalog } from "@/lib/useItemCatalog";
import type { Tables } from "@/lib/supabase/database.types";
import { EstimatedCostField, parseEstimatedCost } from "@/components/EstimatedCostField";
import { useOfflineQueue } from "@/components/OfflineQueueProvider";
import { karachiToday } from "@/lib/karachiTime";

function fromQuotationLines(lines: Tables<"quotation_lines">[], defaultTaxPct: number): EditableLine[] {
  if (!lines.length) return [blankLine(defaultTaxPct, "init-0")];
  return lines.map((l, i) => ({
    key: `q${i}`,
    item_id: l.item_id ?? "",
    description: l.description,
    qty: String(l.qty),
    unit: l.unit ?? "",
    rate: String(l.rate),
    tax_pct: String(l.tax_pct),
  }));
}

function serialize(lines: EditableLine[]): SalesOrderLineInput[] {
  return lines
    .filter((l) => l.description.trim())
    .map((l) => ({
      item_id: l.item_id || undefined,
      description: l.description,
      ordered_qty: Number(l.qty) || 0,
      unit: l.unit || undefined,
      rate: Number(l.rate) || 0,
      tax_pct: Number(l.tax_pct) || 0,
    }));
}

export function NewSalesOrderForm({
  quotationId,
  quotationLines,
  items: itemsProp,
  units,
  defaultPaymentTerms,
  defaultTaxPct,
  creditWarning,
  fromIncomingDocumentId,
  canSetCost = false,
}: {
  quotationId: string;
  quotationLines: Tables<"quotation_lines">[];
  // A first page of items plus those already referenced here — the rest
  // are found by typing, searched in the database. See SearchablePicker.
  items: LineItem[];
  units: Tables<"units">[];
  defaultPaymentTerms: string | null;
  defaultTaxPct: number;
  creditWarning?: string | null;
  /** Owner/Accounts: show the optional "estimated cost" field. */
  canSetCost?: boolean;
  /**
   * Set when this page was reached from Incoming Documents' "PO Received"
   * action — carries the email's attachment over to this Sales Order and
   * marks that document Converted (see createSalesOrderAction). That side
   * effect needs a live round trip, so unlike the rest of this form there
   * is no offline path when this is set — see `submit` below.
   */
  fromIncomingDocumentId?: string;
}) {
  // The form works from this list, not the raw prop: every item picked by
  // searching is merged in, so the lookups below keep resolving. See
  // useItemCatalog.
  const { items, addItem, altUnitsByItem } = useItemCatalog(itemsProp);
  const router = useRouter();
  const [lines, setLines] = useState<EditableLine[]>(fromQuotationLines(quotationLines, defaultTaxPct));
  const [clientPoNumber, setClientPoNumber] = useState("");
  const [workHeading, setWorkHeading] = useState("");
  const [poDate, setPoDate] = useState(karachiToday());
  const [deliverySchedule, setDeliverySchedule] = useState("");
  const [paymentTerms, setPaymentTerms] = useState(defaultPaymentTerms ?? "");
  const [businessLine, setBusinessLine] = useState<"material_supply" | "fabrication">("material_supply");
  const [estimatedCost, setEstimatedCost] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [duplicateWarning, setDuplicateWarning] = useState(false);
  const [pending, startTransition] = useTransition();
  const { isOnline, enqueue } = useOfflineQueue();
  const [savedOffline, setSavedOffline] = useState(false);

  // Phase 2 (Master Offline-First Roadmap): Sales Order creation is pure
  // document creation (no stock posting yet — that only happens at GRN/
  // Delivery, later phases), so like Quotation it's genuinely low-risk
  // offline. NOTE: this is only reachable offline if the parent Quotation
  // already exists server-side — see this form's own RPC entry in
  // offlineQueue.ts for why. DUPLICATE_PO's "Proceed Anyway" confirmation
  // needs a live round-trip to detect in the first place, so it can only
  // be resolved online — the offline path here always queues with
  // confirm_duplicate left at whatever the user already decided.
  function submit(confirmDuplicate: boolean) {
    setError(null);
    const estCost = canSetCost ? parseEstimatedCost(estimatedCost) : null;
    if (estCost === undefined) {
      setError("Estimated cost must be a number (0 or more), or left empty.");
      return;
    }
    if (!clientPoNumber.trim()) {
      setError("Client PO Number is required.");
      return;
    }

    if (!isOnline && fromIncomingDocumentId) {
      setError("You're offline — linking this PO needs to be online so the email's attachment can be carried over. Try again once you're back online.");
      return;
    }

    if (!isOnline) {
      startTransition(async () => {
        await enqueue({
          kind: "create",
          table: "sales_orders",
          recordId: crypto.randomUUID(),
          label: "Sales Order",
          payload: {
            quotation_id: quotationId,
            client_po_number: clientPoNumber.trim(),
            po_date: poDate,
            delivery_schedule: deliverySchedule || null,
            payment_terms: paymentTerms || null,
            business_line: businessLine,
            lines: serialize(lines),
            confirm_duplicate: confirmDuplicate,
            work_heading: workHeading.trim() || null,
          },
        });
        setSavedOffline(true);
      });
      return;
    }

    startTransition(async () => {
      const res = await createSalesOrderAction({
        quotation_id: quotationId,
        client_po_number: clientPoNumber.trim(),
        po_date: poDate,
        delivery_schedule: deliverySchedule || null,
        payment_terms: paymentTerms || null,
        business_line: businessLine,
        lines: serialize(lines),
        confirm_duplicate: confirmDuplicate,
        from_incoming_document_id: fromIncomingDocumentId,
        estimated_cost: estCost,
        work_heading: workHeading.trim() || null,
      });
      if (res.error === "DUPLICATE_PO") {
        setDuplicateWarning(true);
        return;
      }
      if (res.error) {
        setError(res.error);
        return;
      }
      router.push(`/sales-orders/${res.id}`);
    });
  }

  if (savedOffline) {
    return (
      <div className="rounded-xl border border-line bg-surface p-6 max-w-xl space-y-3">
        <p className="rounded-md bg-good-soft px-3 py-2 text-sm text-good">
          Sales Order saved on this device — it will get its SO number and sync automatically once you&apos;re back
          online.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {fromIncomingDocumentId && (
        <div className="rounded-md border border-line bg-surface-2 px-4 py-2.5 text-sm text-ink-soft">
          Linked from an Incoming Document — its attachment will be copied here and it will be marked Converted once this Sales Order is created.
        </div>
      )}
      {creditWarning && (
        <div className="rounded-md border border-warn bg-warn-soft px-4 py-2.5 text-sm text-warn">
          ⚠ {creditWarning} — this is informational only, the order can still proceed.
        </div>
      )}
      <div className="rounded-xl border border-line bg-surface p-5 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-ink-soft">Client PO Number *</span>
            <input
              value={clientPoNumber}
              onChange={(e) => {
                setClientPoNumber(e.target.value);
                setDuplicateWarning(false);
              }}
              className="input"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-ink-soft">PO Date</span>
            <input type="date" value={poDate} onChange={(e) => setPoDate(e.target.value)} className="input" />
          </label>
        </div>
        <label className="block space-y-1.5">
          <span className="text-xs font-medium text-ink-soft">Heading of the work (as on the client&apos;s PO)</span>
          <textarea
            value={workHeading}
            onChange={(e) => setWorkHeading(e.target.value)}
            rows={2}
            maxLength={300}
            placeholder="e.g. Floor Rehabilitation of Export Examiner Porta Cabin (Examination Yard), Size: 10'X40'"
            className="input resize-none"
          />
          <span className="block text-[11px] text-ink-faint">
            Printed above the lines on the GST Invoice and Service Invoice. Keep the quotation&apos;s lines below (change a rate or remove a line if the PO
            differs): their amounts add up to the PO total.
          </span>
        </label>
        <div className="grid grid-cols-2 gap-4">
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-ink-soft">Delivery Schedule</span>
            <input type="date" value={deliverySchedule} onChange={(e) => setDeliverySchedule(e.target.value)} className="input" />
          </label>
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-ink-soft">Payment Terms</span>
            <textarea value={paymentTerms} onChange={(e) => setPaymentTerms(e.target.value)} rows={2} className="input resize-none" />
          </label>
        </div>
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-ink-soft">Business Line *</span>
          <div className="flex gap-4 text-sm">
            <label className="flex items-center gap-1.5">
              <input
                type="radio"
                checked={businessLine === "material_supply"}
                onChange={() => setBusinessLine("material_supply")}
              />
              Material Supply
            </label>
            <label className="flex items-center gap-1.5">
              <input type="radio" checked={businessLine === "fabrication"} onChange={() => setBusinessLine("fabrication")} />
              Fabrication
            </label>
          </div>
        </div>
      </div>

      <QuotationLineEditor
        items={items}
        onItemPicked={addItem}
        units={units}
        lines={lines}
        onChange={setLines}
        defaultTaxPct={defaultTaxPct}
        altUnitsByItem={altUnitsByItem}
      />

      {duplicateWarning && (
        <div className="rounded-md border border-warn bg-warn-soft px-4 py-3 text-sm text-warn space-y-2">
          <p>
            PO number <strong>{clientPoNumber}</strong> has already been used for this client. Different clients can use the
            same PO number — but the same client reusing this number may be a mistake.
          </p>
          <button
            type="button"
            onClick={() => submit(true)}
            disabled={pending}
            className="rounded-md border border-warn bg-bg px-3 py-1.5 text-xs font-medium text-warn hover:bg-surface-2 transition"
          >
            Proceed Anyway
          </button>
        </div>
      )}

      {!isOnline && (
        <p className="rounded-md bg-warn-soft px-3 py-2 text-xs text-warn">
          {fromIncomingDocumentId
            ? "⏳ You're offline — linking this PO needs to be online. Reconnect and try again."
            : "⏳ You're offline — this Sales Order will be saved on this device and synced automatically once you're back online."}
        </p>
      )}

      {error && <p className="rounded-md bg-bad-soft px-3 py-2 text-sm text-bad">{error}</p>}

      {canSetCost && <EstimatedCostField value={estimatedCost} onChange={setEstimatedCost} disabled={!isOnline} />}

      <button
        type="button"
        onClick={() => submit(false)}
        disabled={pending}
        className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:opacity-90 transition disabled:opacity-60"
      >
        {pending ? "Saving…" : isOnline || fromIncomingDocumentId ? "Create Sales Order" : "Save Offline"}
      </button>
    </div>
  );
}
