import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: () => {} }) }));
vi.mock("@/app/actions/orderCosts", () => ({ addOrderCostAction: async () => ({ error: null }), updateOrderCostAction: async () => ({ error: null }), deleteOrderCostAction: async () => ({ error: null }) }));
vi.mock("@/app/actions/salesOrders", () => ({ setSalesOrderEstimatedCostAction: async () => ({ error: null }) }));

import { SalesOrderCostPanel } from "./SalesOrderCostPanel";
import { parseEstimatedCost } from "./EstimatedCostField";

const base = { sales_subtotal: 2000, estimated_cost: 1300, po_cost: 500, po_count: 1, job_cost: 200, other_cost: 0, actual_cost: 700, estimated_profit: 700, actual_profit: 1300 };

describe("SalesOrderCostPanel", () => {
  it("shows selling value, estimate, actual cost and both profits with margin", () => {
    const html = renderToStaticMarkup(<SalesOrderCostPanel salesOrderId="so1" summary={base} canEdit />);
    expect(html).toContain("Cost &amp; Profit");
    expect(html).toContain("2,000.00");
    expect(html).toContain("700.00");
    expect(html).toContain("(35%)");
    expect(html).toContain("(65%)");
    expect(html).toContain("1 linked");
    expect(html).toContain("Save estimate");
  });
  it("says 'not set' with no estimate, and a loss is flagged in the bad colour", () => {
    const html = renderToStaticMarkup(<SalesOrderCostPanel salesOrderId="so1" summary={{ ...base, estimated_cost: null, estimated_profit: null, actual_profit: -150 }} canEdit={false} />);
    expect(html).toContain("not set");
    expect(html).toContain("text-bad");
    expect(html).not.toContain("Save estimate");
  });
});

describe("Other costs on the Sales Order panel", () => {
  const costs = [
    { id: "a", label: "Labour charges", amount: 54000, cost_date: "2026-12-01" },
    { id: "b", label: "Petrol", amount: 8900, cost_date: "2026-12-02" },
  ];
  it("lists each cost with its date and the total, and adds them to the actual cost line", () => {
    const html = renderToStaticMarkup(<SalesOrderCostPanel salesOrderId="so1" summary={{ ...base, other_cost: 62900, actual_cost: 63600, actual_profit: -61600 }} canEdit otherCosts={costs} />);
    for (const t of ["Other Costs", "Labour charges", "54,000", "Petrol", "8,900", "2026-12-01", "Total other costs", "62,900", "(2 written)", "Add cost", "not posted to the accounts"]) expect(html).toContain(t);
    expect(html).toContain("Edit");
    expect(html).toContain("Delete");
  });
  it("is read-only without edit rights", () => {
    const html = renderToStaticMarkup(<SalesOrderCostPanel salesOrderId="so1" summary={{ ...base, other_cost: 62900 }} canEdit={false} otherCosts={costs} />);
    expect(html).toContain("Labour charges");
    expect(html).not.toContain("Add cost");
    expect(html).not.toContain(">Delete<");
  });
  it("says so when nothing is written yet", () => {
    expect(renderToStaticMarkup(<SalesOrderCostPanel salesOrderId="so1" summary={base} canEdit />)).toContain("No other costs written yet.");
  });
});

describe("parseEstimatedCost", () => {
  it("empty is 'not set', numbers pass, junk and negatives are refused", () => {
    expect(parseEstimatedCost("")).toBeNull();
    expect(parseEstimatedCost("  ")).toBeNull();
    expect(parseEstimatedCost("1200.5")).toBe(1200.5);
    expect(parseEstimatedCost("0")).toBe(0);
    expect(parseEstimatedCost("-5")).toBeUndefined();
    expect(parseEstimatedCost("abc")).toBeUndefined();
  });
});
