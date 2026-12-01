import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { SalarySheetDoc, amt, type SalarySheetDocProps, type SalarySheetDocRow } from "./SalarySheetDoc";

const row = (over: Partial<SalarySheetDocRow> = {}): SalarySheetDocRow => ({
  name: "Ali Khan", code: "E001", designation: "Welder", typeLabel: "Permanent", rateLabel: "Rs 40,000/month", daysLabel: "26/26", absentLabel: "A 0",
  lates: 1, otLabel: "2h 30m", base: 40000, ot: 3000, cuts: 500, bonus: 1000, otherCut: 200, fixedCharges: [{ name: "Lunch", amount: 3000 }], gross: 40300, advance: 5000, net: 35300, note: null, ...over,
});

const base: SalarySheetDocProps = {
  sheetNo: "SAL-202627-0005", label: "Monthly", periodFrom: "2026-11-01", periodTo: "2026-11-30", status: "Finalized", paidOn: null, note: null,
  rows: [row(), row({ name: "Bilal Ahmed", code: "E002", designation: null, fixedCharges: [], bonus: 0, otherCut: 0, cuts: 0, advance: 0, base: 30000, ot: 0, gross: 30000, net: 30000 })],
  totals: { base: 70000, ot: 3000, cuts: 500, bonus: 1000, otherCut: 200, fixedCharges: 3000, gross: 70300, advance: 5000, net: 65300 },
  company: { legal_name: "HiTech Engineering", address: null, ntn: null } as never,
  logoUrl: null,
};

describe("SalarySheetDoc", () => {
  it("lists every employee with the sheet, period and totals", () => {
    const html = renderToStaticMarkup(<SalarySheetDoc {...base} />);
    for (const t of ["SALARY SHEET", "SAL-202627-0005", "Monthly", "2026-11-01 to 2026-11-30", "Ali Khan", "Bilal Ahmed", "E001", "Total (2)", "70,300", "65,300", "Net to pay 65,300", "Prepared By", "Approved By"]) {
      expect(html).toContain(t);
    }
  });
  it("shows each fixed charge by name and leaves dashes where there is nothing", () => {
    const html = renderToStaticMarkup(<SalarySheetDoc {...base} />);
    expect(html).toContain("Lunch");
    expect(html).toContain("−3,000");
    expect(html).toContain("—");
  });
  it("marks a draft sheet as not final, but not a finalized one", () => {
    expect(renderToStaticMarkup(<SalarySheetDoc {...base} status="Draft" />)).toContain("DRAFT — not final");
    expect(renderToStaticMarkup(<SalarySheetDoc {...base} />)).not.toContain("not final");
  });
  it("has a signature column for each employee and a friendly note when empty", () => {
    expect(renderToStaticMarkup(<SalarySheetDoc {...base} />)).toContain("Signature");
    const empty = renderToStaticMarkup(<SalarySheetDoc {...base} rows={[]} />);
    expect(empty).toContain("No employee belongs on this sheet");
    expect(empty).not.toContain("Total (");
  });
  it("amt keeps paisa only when there is some", () => {
    expect(amt(1234)).toBe("1,234");
    expect(amt(1234.5)).toBe("1,234.5");
    expect(amt(0)).toBe("0");
  });
});
