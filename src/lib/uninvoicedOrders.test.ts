import { describe, it, expect } from "vitest";
import { lineValueWithGst, totalRemaining, uninvoicedOrders, type OrderForUninvoiced } from "./uninvoicedOrders";

const order = (over: Partial<OrderForUninvoiced> & { lines: OrderForUninvoiced["lines"] }): OrderForUninvoiced => ({
  id: "so1", so_no: "SO-0001", client_po_number: "PO-1", po_date: "2026-12-01", status: "Confirmed", ...over,
});

describe("uninvoicedOrders", () => {
  it("an order with nothing invoiced shows its whole value with GST", () => {
    const r = uninvoicedOrders([order({ lines: [{ ordered_qty: 4, invoiced_qty: 0, rate: 100000, tax_pct: 18 }] })]);
    expect(r).toHaveLength(1);
    expect(r[0]).toMatchObject({ order_total: 472000, invoiced_total: 0, remaining_total: 472000 });
  });
  it("a part-invoiced order shows only what is left", () => {
    const r = uninvoicedOrders([order({ lines: [{ ordered_qty: 10, invoiced_qty: 4, rate: 1000, tax_pct: 18 }] })]);
    expect(r[0]).toMatchObject({ order_total: 11800, invoiced_total: 4720, remaining_total: 7080 });
  });
  it("a fully invoiced order does not appear", () => {
    expect(uninvoicedOrders([order({ lines: [{ ordered_qty: 3, invoiced_qty: 3, rate: 500, tax_pct: 18 }] })])).toEqual([]);
  });
  it("leaves out cancelled and closed orders", () => {
    const lines = [{ ordered_qty: 1, invoiced_qty: 0, rate: 100, tax_pct: 0 }];
    expect(uninvoicedOrders([order({ status: "Cancelled", lines }), order({ status: "Closed", lines })])).toEqual([]);
  });
  it("adds up several lines, with a line that is done and one that is not", () => {
    const r = uninvoicedOrders([order({ lines: [{ ordered_qty: 2, invoiced_qty: 2, rate: 1000, tax_pct: 18 }, { ordered_qty: 5, invoiced_qty: 0, rate: 200, tax_pct: 0 }] })]);
    expect(r[0].remaining_total).toBe(1000);
    expect(r[0].order_total).toBe(3360);
  });
  it("never goes negative when more was invoiced than ordered", () => {
    expect(uninvoicedOrders([order({ lines: [{ ordered_qty: 1, invoiced_qty: 2, rate: 100, tax_pct: 0 }] })])).toEqual([]);
  });
  it("reads numbers that arrive as strings, newest order first, and totals them", () => {
    const rows = uninvoicedOrders([
      order({ id: "a", so_no: "SO-1", po_date: "2026-11-01", lines: [{ ordered_qty: "1", invoiced_qty: "0", rate: "100.00", tax_pct: "0.00" }] }),
      order({ id: "b", so_no: "SO-2", po_date: "2026-12-01", lines: [{ ordered_qty: "2", invoiced_qty: "0", rate: "50", tax_pct: "0" }] }),
    ]);
    expect(rows.map((r) => r.id)).toEqual(["b", "a"]);
    expect(totalRemaining(rows)).toBe(200);
  });
  it("rounds GST the way an invoice does (per line, to the paisa)", () => {
    expect(lineValueWithGst(3, 33.333, 18)).toBe(118);
    expect(lineValueWithGst(1, 0.01, 18)).toBe(0.01);
  });
});
