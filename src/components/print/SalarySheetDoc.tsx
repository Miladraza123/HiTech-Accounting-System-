import { printStyles } from "@/lib/printStyles";
import { PrintLogoBlock } from "@/components/PrintLogoBlock";
import { PrintFooter } from "@/components/PrintFooter";
import { PrintSignoff } from "@/components/PrintSignoff";

export const SALARY_SHEET_SCOPE = "print-salary-sheet";

export type SalarySheetDocRow = {
  name: string;
  code: string;
  designation: string | null;
  typeLabel: string;
  rateLabel: string;
  /** "present / working" and absent, already formatted */
  daysLabel: string;
  absentLabel: string;
  lates: number;
  otLabel: string;
  base: number;
  ot: number;
  cuts: number;
  bonus: number;
  otherCut: number;
  fixedCharges: { name: string; amount: number }[];
  gross: number;
  advance: number;
  net: number;
  note: string | null;
};

export type SalarySheetDocProps = {
  sheetNo: string;
  label: string; // "Monthly" / "Daily wagers (weekly)"
  periodFrom: string;
  periodTo: string;
  status: string;
  paidOn: string | null;
  note: string | null;
  rows: SalarySheetDocRow[];
  totals: { base: number; ot: number; cuts: number; bonus: number; otherCut: number; fixedCharges: number; gross: number; advance: number; net: number };
  company: Parameters<typeof PrintLogoBlock>[0]["company"];
  logoUrl: string | null;
};

/** Plain amounts for the table (the heading says "Rs"): thousands separators, paisa only when there are some. */
export function amt(n: number): string {
  return Number(n).toLocaleString("en-PK", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
}

/** The salary sheet as one printable / downloadable document: every employee on the sheet, then the totals. */
export function SalarySheetDoc(p: SalarySheetDocProps) {
  const final = p.status === "Finalized" || p.status === "Paid";
  return (
    <div className={SALARY_SHEET_SCOPE}>
      <style dangerouslySetInnerHTML={{ __html: printStyles(SALARY_SHEET_SCOPE) }} />
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .${SALARY_SHEET_SCOPE} table.sheet { font-size: 9px; margin-top: 10px; }
        .${SALARY_SHEET_SCOPE} table.sheet th, .${SALARY_SHEET_SCOPE} table.sheet td { padding: 4px 4px; vertical-align: top; }
        .${SALARY_SHEET_SCOPE} table.sheet th { font-size: 8px; }
        .${SALARY_SHEET_SCOPE} table.sheet thead { display: table-header-group; }
        .${SALARY_SHEET_SCOPE} table.sheet tr { break-inside: avoid; page-break-inside: avoid; }
        .${SALARY_SHEET_SCOPE} table.sheet .sub { color: #565B68; font-size: 8px; }
        .${SALARY_SHEET_SCOPE} table.sheet .neg { color: #A33; }
        .${SALARY_SHEET_SCOPE} table.sheet .sign { width: 62px; }
        .${SALARY_SHEET_SCOPE} table.sheet tfoot td { font-weight: 700; background: #EFEAE0; }
        .${SALARY_SHEET_SCOPE} .draft { margin-top: 6px; font-size: 11px; font-weight: 700; color: #A33; }
      `,
        }}
      />
      <div className="hdr">
        <PrintLogoBlock company={p.company} logoUrl={p.logoUrl} showPhone={false} showEmail={false} />
        <div style={{ textAlign: "right" }}>
          <h1>SALARY SHEET</h1>
          <div className="muted">{p.sheetNo}</div>
          <div className="muted">
            {p.label} · {p.periodFrom} to {p.periodTo}
          </div>
          {p.paidOn && <div className="muted">Paid on {p.paidOn}</div>}
        </div>
      </div>
      {!final && <div className="draft">{p.status.toUpperCase()} — not final</div>}
      {p.note && <div className="muted">Note: {p.note}</div>}
      <div className="muted" style={{ marginTop: 4 }}>
        All amounts in Rs. Cuts = late + early leaving + sandwich rule.
      </div>

      <table className="sheet" data-pdf-rows="1">
        <thead>
          <tr>
            <th>#</th>
            <th>Employee</th>
            <th className="num">Days (Present / Working) · Absent</th>
            <th className="num">Base</th>
            <th className="num">OT</th>
            <th className="num">Cuts</th>
            <th className="num">Bonus / Other / Fixed</th>
            <th className="num">Gross</th>
            <th className="num">Advance</th>
            <th className="num">Net</th>
            <th className="sign">Signature</th>
          </tr>
        </thead>
        <tbody>
          {p.rows.map((r, i) => (
            <tr key={r.code + i}>
              <td>{i + 1}</td>
              <td>
                <div style={{ fontWeight: 600 }}>{r.name}</div>
                <div className="sub">
                  {r.code} · {r.typeLabel}
                  {r.designation ? ` · ${r.designation}` : ""}
                </div>
                <div className="sub">{r.rateLabel}</div>
              </td>
              <td className="num">
                {r.daysLabel} · {r.absentLabel}
                <div className="sub">
                  {r.lates} late · OT {r.otLabel}
                </div>
              </td>
              <td className="num">{amt(r.base)}</td>
              <td className="num">{amt(r.ot)}</td>
              <td className="num">{r.cuts ? <span className="neg">−{amt(r.cuts)}</span> : "—"}</td>
              <td className="num">
                {r.bonus > 0 && <div>+{amt(r.bonus)}</div>}
                {r.otherCut > 0 && <div className="neg">−{amt(r.otherCut)}</div>}
                {r.fixedCharges.map((c, j) => (
                  <div key={j} className="neg">
                    −{amt(c.amount)} <span className="sub">{c.name}</span>
                  </div>
                ))}
                {r.note && <div className="sub">{r.note}</div>}
                {!r.bonus && !r.otherCut && !r.fixedCharges.length && !r.note && "—"}
              </td>
              <td className="num">{amt(r.gross)}</td>
              <td className="num">{r.advance ? `−${amt(r.advance)}` : "—"}</td>
              <td className="num" style={{ fontWeight: 700 }}>
                {amt(r.net)}
              </td>
              <td className="sign" />
            </tr>
          ))}
          {!p.rows.length && (
            <tr>
              <td colSpan={11} style={{ textAlign: "center" }}>
                No employee belongs on this sheet for this period.
              </td>
            </tr>
          )}
        </tbody>
        {p.rows.length > 0 && (
          <tfoot>
            <tr>
              <td colSpan={3}>Total ({p.rows.length})</td>
              <td className="num">{amt(p.totals.base)}</td>
              <td className="num">{amt(p.totals.ot)}</td>
              <td className="num">−{amt(p.totals.cuts)}</td>
              <td className="num">
                +{amt(p.totals.bonus)} / −{amt(p.totals.otherCut)} / −{amt(p.totals.fixedCharges)}
              </td>
              <td className="num">{amt(p.totals.gross)}</td>
              <td className="num">−{amt(p.totals.advance)}</td>
              <td className="num">{amt(p.totals.net)}</td>
              <td />
            </tr>
          </tfoot>
        )}
      </table>

      <div className="totals">
        <span>Gross {amt(p.totals.gross)}</span>
        <span>Advances back {amt(p.totals.advance)}</span>
        <span className="grand">Net to pay {amt(p.totals.net)}</span>
      </div>

      <PrintSignoff ourLabel="Prepared By" theirLabel="Approved By" signatureUrl={null} stampUrl={null} />
      <PrintFooter />
    </div>
  );
}
