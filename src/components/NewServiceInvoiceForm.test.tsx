import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";

vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: () => {} }) }));
vi.mock("@/app/actions/serviceJobs", () => ({ createServiceInvoiceAction: async () => ({ error: null }), getAvailableServiceInvoiceNumbersAction: async () => [] }));
// the form shows its fields only once it is opened; render the opened state through a tiny wrapper of the same module
import * as mod from "./NewServiceInvoiceForm";

describe("fromQuoted (the invoice's starting lines)", () => {
  it("keeps every quoted line with its own quantity, rate and tax, and drops empty ones", () => {
    const lines = mod.fromQuoted([
      { description: "Dismantling", qty: 1, rate: 318000, tax_pct: 15 },
      { description: "   ", qty: 1, rate: 5, tax_pct: 15 },
      { description: "MS floor", qty: 2, rate: 90000, tax_pct: 15 },
    ]);
    expect(lines.map((l) => [l.description, l.qty, l.rate, l.tax_pct])).toEqual([
      ["Dismantling", 1, 318000, 15],
      ["MS floor", 2, 90000, 15],
    ]);
    expect(new Set(lines.map((l) => l.key)).size).toBe(2);
  });
  it("falls back to one blank line when the job has no quoted lines", () => {
    expect(mod.fromQuoted([])).toHaveLength(1);
    expect(mod.fromQuoted([])[0].description).toBe("");
  });
});

describe("NewServiceInvoiceForm", () => {
  it("is a closed button at first", () => {
    expect(renderToStaticMarkup(createElement(mod.NewServiceInvoiceForm, { serviceJobId: "s1", quotedLines: [{ description: "Item A", qty: 1, rate: 100, tax_pct: 15 }] }))).toContain("Create Service Invoice");
  });
});
