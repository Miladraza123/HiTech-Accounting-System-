import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getCurrentUser, hasRole, isOwner } from "@/lib/auth";
import { hasPermission } from "@/lib/permissions";
import { CompleteServiceJobButton } from "@/components/CompleteServiceJobButton";
import { CancelWithReasonButton } from "@/components/CancelWithReasonButton";
import { NewServiceDeliveryForm } from "@/components/NewServiceDeliveryForm";
import { NewServiceInvoiceForm } from "@/components/NewServiceInvoiceForm";
import { PrintPdfActions } from "@/components/PrintPdfActions";
import { InlineFieldEdit } from "@/components/InlineFieldEdit";
import { SiteMaterialForm } from "@/components/SiteMaterialForm";
import { costHeading, summarizeMaterial } from "@/lib/serviceMaterial";
import { OtherCostsEditor } from "@/components/OtherCostsEditor";
import { totalOtherCost } from "@/lib/otherCosts";
import {
  cancelServiceJobAction,
  cancelServiceDeliveryAction,
  cancelServiceInvoiceAction,
  updateServiceJobDcNoAction,
  setServiceJobHeadingAction,
} from "@/app/actions/serviceJobs";
import { cancelSiteMaterialDocAction } from "@/app/actions/siteMaterial";

const JOB_STATUS_STYLE: Record<string, string> = {
  Received: "bg-warn-soft text-warn",
  Completed: "bg-ledger-soft text-ledger",
  Delivered: "bg-good-soft text-good",
  Cancelled: "bg-bad-soft text-bad",
};

export default async function ServiceJobDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await getCurrentUser();
  const canManageJob = await hasPermission(user, "service_job.manage");
  const canManageDelivery = await hasPermission(user, "service_delivery.manage");
  const canManageInvoice = await hasPermission(user, "service_invoice.manage");
  const canManageMaterial = await hasPermission(user, "service_material.manage");
  // The cost ledger is finance-only in the database; the panel is hidden for everyone else.
  const canSeeCost = isOwner(user) || hasRole(user, "accounts") || hasRole(user, "auditor");

  const supabase = await createClient();
  const [{ data: job }, { data: deliveries }, { data: invoices }, { data: company }, { data: materialDocs }, { data: costLedger }, { data: warehouses }] = await Promise.all([
    supabase.from("service_jobs").select("*, parties(legal_name, billing_address)").eq("id", id).maybeSingle(),
    supabase.from("service_deliveries").select("*").eq("service_job_id", id).order("created_at", { ascending: false }),
    supabase.from("service_invoices").select("*, service_invoice_lines(*)").eq("service_job_id", id).order("created_at", { ascending: false }),
    supabase.from("company").select("signature_path, stamp_path").maybeSingle(),
    supabase
      .from("service_material_docs")
      .select("*, service_material_lines(item_id, description, qty, unit, sort_order, is_stock, line_description)")
      .eq("service_job_id", id)
      .order("created_at", { ascending: false }),
    canSeeCost ? supabase.from("service_job_cost_ledger").select("item_id, label, amount").eq("service_job_id", id) : Promise.resolve({ data: null }),
    supabase.from("warehouses").select("id, name").eq("is_active", true).order("name"),
  ]);

  if (!job) notFound();

  // Costs written by hand (labour, petrol, ...): shown to whoever can see the job's cost; only Owner/Accounts change them.
  const { data: otherCostRows } = canSeeCost
    ? await supabase.from("order_cost_entries").select("id, label, amount, cost_date").eq("service_job_id", id).order("cost_date").order("created_at")
    : { data: null };
  const otherCosts = (otherCostRows ?? []).map((r) => ({ id: r.id, label: r.label, amount: Number(r.amount), cost_date: r.cost_date }));
  const otherCostTotal = totalOtherCost(otherCosts);
  const canWriteCost = (isOwner(user) || hasRole(user, "accounts")) && job.status !== "Cancelled";

  // A job raised from a client PO on a quotation: which quotation, and the service lines that were quoted.
  const { data: fromQuotation } = job.quotation_id
    ? await supabase.from("quotations").select("id, quotation_no").eq("id", job.quotation_id).maybeSingle()
    : { data: null };
  const quotedLines = (Array.isArray(job.quoted_lines) ? job.quoted_lines : []) as {
    description?: string;
    qty?: number;
    unit?: string | null;
    rate?: number;
  }[];

  const party = job.parties as unknown as { legal_name: string; billing_address: string | null } | null;
  const canComplete = canManageJob && job.status === "Received";
  const material = summarizeMaterial(materialDocs ?? [], canSeeCost ? costLedger ?? [] : null);
  const materialOut = material.netQty !== 0;
  const canCancelJob =
    isOwner(user) && job.status !== "Cancelled" && !deliveries?.some((d) => d.status !== "Cancelled") && !invoices?.some((i) => i.status !== "Cancelled") && !materialOut;
  const canIssueMaterial = canManageMaterial && (job.status === "Received" || job.status === "Completed");
  const invoicedExGst = (invoices ?? []).filter((i) => i.status !== "Cancelled").reduce((t, i) => t + Number(i.subtotal), 0);
  const canDeliver = canManageDelivery && job.status === "Completed";
  const canInvoice = canManageInvoice && job.status !== "Cancelled";

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <Link href="/service-jobs" className="text-xs text-ink-faint hover:text-ink">
            ← Service Jobs
          </Link>
          <div className="mt-1 flex flex-wrap items-center gap-3">
            <h1 className="text-lg font-semibold text-ink font-mono">{job.job_no}</h1>
            <span className={`rounded-full px-2 py-0.5 text-xs font-mono ${JOB_STATUS_STYLE[job.status] ?? ""}`}>{job.status}</span>
          </div>
          <p className="text-sm text-ink-soft mt-0.5">{party?.legal_name}</p>
          {job.client_po_no && <p className="text-xs text-ink-faint mt-0.5">Client PO: <span className="font-mono">{job.client_po_no}</span></p>}
        </div>
      </div>

      {job.status === "Cancelled" && job.cancel_reason && (
        <div className="rounded-md bg-bad-soft border border-bad px-4 py-2 text-sm text-bad">Cancel reason: {job.cancel_reason}</div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-xl border border-line bg-surface p-4 space-y-2 text-sm">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs text-ink-faint uppercase tracking-wide font-mono">Machine/Part</p>
                <p className="text-ink mt-0.5">{job.asset_description}</p>
              </div>
              <div>
                {canManageJob ? (
                  <InlineFieldEdit
                    label="Client's DC"
                    value={job.customer_dc_no}
                    onSave={updateServiceJobDcNoAction.bind(null, id, job.customer_dc_no)}
                  />
                ) : (
                  <>
                    <p className="text-xs text-ink-faint uppercase tracking-wide font-mono">Client&apos;s DC</p>
                    <p className="text-ink mt-0.5">{job.customer_dc_no ?? "—"}</p>
                  </>
                )}
                {job.customer_dc_date && <p className="text-xs text-ink-faint mt-0.5">({job.customer_dc_date})</p>}
              </div>
              <div className="col-span-2">
                {canManageJob && job.status !== "Cancelled" ? (
                  <InlineFieldEdit label="Heading of the work (printed on the invoice)" value={job.work_heading} placeholder="— not written" onSave={setServiceJobHeadingAction.bind(null, id)} />
                ) : (
                  <>
                    <p className="text-xs text-ink-faint uppercase tracking-wide font-mono">Heading of the work</p>
                    <p className="text-ink mt-0.5">{job.work_heading ?? "—"}</p>
                  </>
                )}
              </div>
            </div>
            {fromQuotation && (
              <div>
                <p className="text-xs text-ink-faint uppercase tracking-wide font-mono">From Quotation</p>
                <Link href={`/quotations/${fromQuotation.id}`} className="mt-0.5 inline-block font-mono text-xs text-accent-ink underline underline-offset-2">
                  {fromQuotation.quotation_no}
                </Link>
                {quotedLines.length > 0 && (
                  <ul className="mt-1 space-y-0.5 text-xs text-ink-soft">
                    {quotedLines.map((l, i) => (
                      <li key={i} className="whitespace-pre-line">
                        {l.description} — {l.qty} {l.unit ?? ""} @ {Number(l.rate ?? 0).toLocaleString()}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
            {job.received_condition_notes && (
              <div>
                <p className="text-xs text-ink-faint uppercase tracking-wide font-mono">Condition on Receipt</p>
                <p className="text-ink-soft mt-0.5">{job.received_condition_notes}</p>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <h2 className="text-sm font-semibold text-ink">Material for Site (DC)</h2>
            {!!materialDocs?.length && (
              <div className="rounded-xl border border-line bg-surface overflow-hidden divide-y divide-line">
                {materialDocs.map((d) => {
                  const dl = [...(d.service_material_lines as unknown as { item_id: string | null; description: string; qty: number; unit: string | null; sort_order: number; is_stock: boolean; line_description: string | null }[])].sort(
                    (a, b) => a.sort_order - b.sort_order
                  );
                  return (
                    <div key={d.id} className="px-4 py-2.5 text-sm space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs">
                          <span className="font-mono text-ink">{d.doc_no}</span>{" "}
                          <span className="text-ink-faint">{d.kind === "issue" ? "Issued to site" : "Returned from site"}</span>
                        </span>
                        <div className="flex items-center gap-3">
                          {d.kind === "issue" && d.status !== "Cancelled" && (
                            <PrintPdfActions
                              printPath={`/service-material/${d.id}/print`}
                              filename={`${d.doc_no}.pdf`}
                              hasSignature={!!company?.signature_path}
                              hasStamp={!!company?.stamp_path}
                              hasPhone={false}
                              hasEmail={false}
                            />
                          )}
                          <span className={`rounded-full px-2 py-0.5 text-xs font-mono ${d.status === "Cancelled" ? "bg-bad-soft text-bad" : "bg-good-soft text-good"}`}>{d.status}</span>
                        </div>
                      </div>
                      <p className="text-xs text-ink-faint">
                        {d.doc_date} {d.reference && `· Ref ${d.reference}`} {d.vehicle_no && `· ${d.vehicle_no}`} {d.driver_name && `· ${d.driver_name}`}
                      </p>
                      {d.dc_description && <p className="text-xs text-ink-soft">{d.dc_description}</p>}
                      <ul className="text-xs text-ink-soft space-y-0.5">
                        {dl.map((l, i) => (
                          <li key={i}>
                            {l.description} — {Number(l.qty)} {l.unit ?? ""}
                            {!l.is_stock && <span className="ml-1 text-ink-faint">(custom, no stock)</span>}
                            {l.line_description && <span className="ml-1 text-ink-faint">· {l.line_description}</span>}
                          </li>
                        ))}
                      </ul>
                      {d.status === "Cancelled" && d.cancel_reason && <p className="text-xs text-bad">Reason: {d.cancel_reason}</p>}
                      {isOwner(user) && d.status !== "Cancelled" && (job.status === "Received" || job.status === "Completed") && (
                        <CancelWithReasonButton label="Cancel this document" onCancel={cancelSiteMaterialDocAction.bind(null, d.id, `/service-jobs/${id}`)} />
                      )}
                    </div>
                  );
                })}
              </div>
            )}
            {!materialDocs?.length && <p className="text-xs text-ink-faint">No material issued to this job yet.</p>}
            {canIssueMaterial && <SiteMaterialForm serviceJobId={id} warehouses={warehouses ?? []} defaultReference={job.client_po_no ?? ""} />}
            {materialOut && <p className="text-xs text-warn">Material is still out on this job. Record what comes back before cancelling the job.</p>}
          </div>

          {canSeeCost && material.rows.length > 0 && (
            <div className="rounded-xl border border-line bg-surface overflow-hidden">
              <h2 className="px-4 pt-3 text-sm font-semibold text-ink">{costHeading(job.status)}</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm mt-2">
                  <thead className="bg-surface-2 text-xs font-mono uppercase tracking-wide text-ink-faint">
                    <tr>
                      <th className="text-left px-4 py-2">Material</th>
                      <th className="text-right px-4 py-2">Issued</th>
                      <th className="text-right px-4 py-2">Returned</th>
                      <th className="text-right px-4 py-2">On job</th>
                      <th className="text-right px-4 py-2">Cost</th>
                    </tr>
                  </thead>
                  <tbody>
                    {material.rows.map((r) => (
                      <tr key={r.key} className="border-t border-line">
                        <td className="px-4 py-2">
                          {r.description}
                          {r.custom && <span className="ml-1 text-[11px] text-ink-faint">(custom, no stock)</span>}
                        </td>
                        <td className="px-4 py-2 text-right tabular">{r.issued}</td>
                        <td className="px-4 py-2 text-right tabular">{r.returned || "—"}</td>
                        <td className="px-4 py-2 text-right tabular">{r.net}</td>
                        <td className="px-4 py-2 text-right tabular">{(r.cost ?? 0).toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="border-t-2 border-line-strong bg-surface-2 font-medium">
                    <tr>
                      <td className="px-4 py-2" colSpan={4}>
                        {job.status === "Delivered" ? "Total Cost" : "Cost so far"}
                      </td>
                      <td className="px-4 py-2 text-right tabular">{(material.totalCost ?? 0).toLocaleString()}</td>
                    </tr>
                    {invoicedExGst > 0 && (
                      <>
                        <tr>
                          <td className="px-4 py-2 text-ink-soft font-normal" colSpan={4}>
                            Invoiced (without GST)
                          </td>
                          <td className="px-4 py-2 text-right tabular font-normal">{invoicedExGst.toLocaleString()}</td>
                        </tr>
                        <tr>
                          <td className="px-4 py-2 text-ink-soft font-normal" colSpan={4}>
                            Invoiced minus material cost
                          </td>
                          <td className="px-4 py-2 text-right tabular font-normal">{(invoicedExGst - (material.totalCost ?? 0)).toLocaleString()}</td>
                        </tr>
                      </>
                    )}
                  </tfoot>
                </table>
              </div>
            </div>
          )}

          {canSeeCost && (
            <div className="rounded-xl border border-line bg-surface p-4 space-y-3">
              <OtherCostsEditor owner={{ service_job_id: id }} entries={otherCosts} canEdit={canWriteCost} />
              {otherCosts.length > 0 && (
                <dl className="grid grid-cols-2 gap-x-6 gap-y-1 border-t border-line pt-3 text-sm">
                  <dt className="text-ink-soft">Material cost</dt>
                  <dd className="text-right tabular text-ink">{(material.totalCost ?? 0).toLocaleString()}</dd>
                  <dt className="text-ink-soft">Other costs</dt>
                  <dd className="text-right tabular text-ink">{otherCostTotal.toLocaleString()}</dd>
                  <dt className="font-medium text-ink">Total cost</dt>
                  <dd className="text-right tabular font-medium text-ink">{((material.totalCost ?? 0) + otherCostTotal).toLocaleString()}</dd>
                  {invoicedExGst > 0 && (
                    <>
                      <dt className="text-ink-soft">Invoiced (without GST)</dt>
                      <dd className="text-right tabular text-ink">{invoicedExGst.toLocaleString()}</dd>
                      <dt className="text-ink-soft">Invoiced minus material and other costs</dt>
                      <dd className="text-right tabular text-ink">{(invoicedExGst - (material.totalCost ?? 0) - otherCostTotal).toLocaleString()}</dd>
                    </>
                  )}
                </dl>
              )}
            </div>
          )}

          {!!deliveries?.length && (
            <div className="space-y-2">
              <h2 className="text-sm font-semibold text-ink">Service Deliveries</h2>
              <div className="rounded-xl border border-line bg-surface overflow-hidden divide-y divide-line">
                {deliveries.map((d) => (
                  <div key={d.id} className="px-4 py-2.5 text-sm space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-ink">{d.delivery_no}</span>
                      <span className={`rounded-full px-2 py-0.5 text-xs font-mono ${d.status === "Cancelled" ? "bg-bad-soft text-bad" : "bg-good-soft text-good"}`}>{d.status}</span>
                    </div>
                    <p className="text-xs text-ink-faint">
                      {d.delivery_date} {d.vehicle_no && `· ${d.vehicle_no}`} {d.driver_name && `· ${d.driver_name}`}
                    </p>
                    {d.status === "Cancelled" && d.cancel_reason && <p className="text-xs text-bad">Reason: {d.cancel_reason}</p>}
                    {isOwner(user) && d.status !== "Cancelled" && (
                      <CancelWithReasonButton label="Cancel this Delivery" onCancel={cancelServiceDeliveryAction.bind(null, d.id, id)} />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {canDeliver && <NewServiceDeliveryForm serviceJobId={id} />}

          {!!invoices?.length && (
            <div className="space-y-2">
              <h2 className="text-sm font-semibold text-ink">Service Invoices</h2>
              <div className="rounded-xl border border-line bg-surface overflow-hidden divide-y divide-line">
                {invoices.map((inv) => {
                  const lines = inv.service_invoice_lines as unknown as { id: string; description: string; qty: number; rate: number; tax_pct: number; amount: number }[];
                  return (
                    <div key={inv.id} className="px-4 py-2.5 text-sm space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-ink">{inv.status === "Cancelled" && !inv.invoice_no.includes("(cancelled)") ? `${inv.invoice_no} (cancelled)` : inv.invoice_no}</span>
                        <div className="flex items-center gap-3">
                          {inv.status !== "Cancelled" && (
                            <PrintPdfActions
                              printPath={`/service-invoices/${inv.id}/print`}
                              filename={`SRB Invoice No ${inv.invoice_no}.pdf`}
                              hasSignature={!!company?.signature_path}
                              hasStamp={!!company?.stamp_path}
                              hasPhone={false}
                              hasEmail={false}
                            />
                          )}
                          <span className={`rounded-full px-2 py-0.5 text-xs font-mono ${inv.status === "Cancelled" ? "bg-bad-soft text-bad" : "bg-good-soft text-good"}`}>{inv.status}</span>
                        </div>
                      </div>
                      {inv.client_po_no && <p className="text-xs text-ink-soft">Client PO: {inv.client_po_no}</p>}
                      <ul className="text-xs text-ink-soft space-y-0.5">
                        {lines.map((l) => (
                          <li key={l.id} className="flex justify-between">
                            <span>{l.description} ({l.qty} × {l.rate})</span>
                            <span className="tabular">{l.amount}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="text-xs text-ink-faint">{inv.invoice_date} · Total: {inv.grand_total.toLocaleString()}</p>
                      {inv.status === "Cancelled" && inv.cancel_reason && <p className="text-xs text-bad">Reason: {inv.cancel_reason}</p>}
                      {isOwner(user) && inv.status !== "Cancelled" && (
                        <CancelWithReasonButton label="Cancel this Invoice" onCancel={cancelServiceInvoiceAction.bind(null, inv.id, id)} />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {canInvoice && <NewServiceInvoiceForm serviceJobId={id} jobPoNo={job.client_po_no} quotedLines={quotedLines} />}
        </div>

        <div className="space-y-6">
          {(canComplete || canCancelJob) && (
            <div className="rounded-xl border border-line bg-surface p-4 space-y-2">
              <h2 className="text-sm font-semibold text-ink mb-2">Actions</h2>
              {canComplete && <CompleteServiceJobButton serviceJobId={id} />}
              {canCancelJob && <CancelWithReasonButton label="Cancel Service Job" onCancel={cancelServiceJobAction.bind(null, id)} />}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
