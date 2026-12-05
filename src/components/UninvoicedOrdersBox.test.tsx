import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { UninvoicedOrdersBox } from "./UninvoicedOrdersBox";

describe("UninvoicedOrdersBox", () => {
  it("lists each open order with what is left, the client PO and a total", () => {
    const html = renderToStaticMarkup(
      <UninvoicedOrdersBox
        orders={[
          { id: "a", so_no: "SO-0012", client_po_number: "4500101", po_date: "2026-12-02", order_total: 590000, invoiced_total: 0, remaining_total: 590000 },
          { id: "b", so_no: "SO-0009", client_po_number: null, po_date: "2026-11-20", order_total: 1200000, invoiced_total: 400000, remaining_total: 800000 },
        ]}
      />
    );
    for (const t of ["Orders not yet invoiced", "SO-0012", "590,000", "PO 4500101", "SO-0009", "800,000", "No client PO", "1,200,000 ordered, 400,000 invoiced", "Total to be invoiced (2)", "1,390,000", "Not part of the ledger balance"]) {
      expect(html).toContain(t);
    }
    expect(html).toContain("/sales-orders/a");
  });
  it("says so when nothing is waiting", () => {
    expect(renderToStaticMarkup(<UninvoicedOrdersBox orders={[]} />)).toContain("No order is waiting for an invoice.");
  });
});
