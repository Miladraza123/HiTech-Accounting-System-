import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: () => {} }) }));
vi.mock("@/app/actions/invoices", () => ({ updateInvoiceLineDescriptionAction: async () => ({ error: null }) }));

import { InvoiceQuotationDetails } from "./InvoiceQuotationDetails";

const lines = [{ id: "l1", description: "Floor Rehabilitation of Export Examiner Porta Cabin" }];
const quotationLines = [{ id: "q1", description: "Complete dismantling", qty: 1, unit: "JOB", rate: 318000 }];

describe("InvoiceQuotationDetails", () => {
  it("offers the button when the order has quotation items and the invoice has lines", () => {
    expect(renderToStaticMarkup(<InvoiceQuotationDetails invoiceId="i1" lines={lines} quotationLines={quotationLines} />)).toContain("Add quotation details");
  });
  it("shows nothing without quotation items or without invoice lines", () => {
    expect(renderToStaticMarkup(<InvoiceQuotationDetails invoiceId="i1" lines={lines} quotationLines={[]} />)).toBe("");
    expect(renderToStaticMarkup(<InvoiceQuotationDetails invoiceId="i1" lines={[]} quotationLines={quotationLines} />)).toBe("");
  });
});
