import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { RESTORE_TABLE_ORDER } from "./restoreTableOrder";

describe("RESTORE_TABLE_ORDER", () => {
  it("matches backup/backup.js TABLE_ORDER exactly (kept in sync by hand)", () => {
    const src = readFileSync(join(__dirname, "../../backup/backup.js"), "utf8");
    const block = src.slice(src.indexOf("const TABLE_ORDER = ["), src.indexOf("];", src.indexOf("const TABLE_ORDER = [")));
    const tables = [...block.matchAll(/"([a-z_]+)"/g)].map((m) => m[1]);
    expect(tables).toEqual([...RESTORE_TABLE_ORDER]);
  });

  it("lists every HR table once", () => {
    const hr = RESTORE_TABLE_ORDER.filter((t) => t.startsWith("hr_"));
    expect(hr).toHaveLength(15);
    expect(new Set(RESTORE_TABLE_ORDER).size).toBe(RESTORE_TABLE_ORDER.length);
  });

  it("carries the Service, dispatch, incoming-document and payment-amendment tables, parents before children", () => {
    const at = (t: string) => RESTORE_TABLE_ORDER.indexOf(t as never);
    for (const t of ["service_jobs", "service_deliveries", "service_invoices", "service_invoice_lines", "dispatch_go_aheads", "job_material_events", "query_assignments", "payment_amendments", "incoming_documents", "incoming_document_attachments", "trusted_senders", "order_cost_entries"]) {
      expect(at(t), t).toBeGreaterThan(-1);
    }
    const before = (parent: string, child: string) => expect(at(parent), `${parent} before ${child}`).toBeLessThan(at(child));
    before("parties", "service_jobs");
    before("quotations", "service_jobs");
    before("service_jobs", "service_deliveries");
    before("service_jobs", "service_invoices");
    before("service_invoices", "service_invoice_lines");
    before("service_jobs", "service_material_docs");
    before("service_jobs", "service_job_cost_ledger");
    before("service_jobs", "order_cost_entries");
    before("sales_orders", "order_cost_entries");
    before("delivery_challans", "dispatch_go_aheads");
    before("jobs", "job_material_events");
    before("queries", "query_assignments");
    before("payments", "payment_amendments");
    before("queries", "incoming_documents");
    before("incoming_documents", "incoming_document_attachments");
  });

  it("leaves out the tables that hold device keys, invite tokens or short-lived alerts", () => {
    for (const t of ["push_subscriptions", "user_invites", "system_bootstrap", "notifications"]) {
      expect(RESTORE_TABLE_ORDER as readonly string[]).not.toContain(t);
    }
  });
});
