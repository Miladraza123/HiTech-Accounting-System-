import Link from "next/link";
import { totalRemaining, type UninvoicedOrder } from "@/lib/uninvoicedOrders";

function rs(n: number) {
  const d = Number.isInteger(n) ? 0 : 2; // paisa shown as two digits (.50), whole rupees without decimals
  return n.toLocaleString("en-PK", { minimumFractionDigits: d, maximumFractionDigits: d });
}

/**
 * Side box on a customer's ledger: the customer's open Sales Orders that are not (fully) invoiced yet, with what is
 * left to invoice (GST included). For information only; it is not part of the ledger balance and posts nothing.
 */
export function UninvoicedOrdersBox({ orders }: { orders: UninvoicedOrder[] }) {
  return (
    <div className="rounded-xl border border-line bg-surface overflow-hidden">
      <div className="border-b border-line px-4 py-2.5">
        <h2 className="text-sm font-semibold text-ink">Orders not yet invoiced</h2>
        <p className="text-[11px] text-ink-faint">Open Sales Orders, GST included. Not part of the ledger balance.</p>
      </div>
      {orders.length === 0 ? (
        <p className="px-4 py-5 text-center text-xs text-ink-faint">No order is waiting for an invoice.</p>
      ) : (
        <ul className="divide-y divide-line text-sm">
          {orders.map((o) => (
            <li key={o.id} className="px-4 py-2">
              <div className="flex items-start justify-between gap-2">
                <Link href={`/sales-orders/${o.id}`} className="font-mono text-xs text-accent-ink underline underline-offset-2">
                  {o.so_no}
                </Link>
                <span className="shrink-0 tabular font-medium text-ink">{rs(o.remaining_total)}</span>
              </div>
              <p className="mt-0.5 break-words text-[11px] text-ink-faint">
                {o.client_po_number ? `PO ${o.client_po_number}` : "No client PO"}
                {o.po_date ? ` · ${o.po_date}` : ""}
              </p>
              {o.invoiced_total > 0 && (
                <p className="text-[11px] text-ink-faint tabular">
                  {rs(o.order_total)} ordered, {rs(o.invoiced_total)} invoiced
                </p>
              )}
            </li>
          ))}
          <li className="flex items-center justify-between bg-surface-2 px-4 py-2 text-sm font-medium">
            <span>Total to be invoiced ({orders.length})</span>
            <span className="tabular">{rs(totalRemaining(orders))}</span>
          </li>
        </ul>
      )}
    </div>
  );
}
