import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getCurrentUser } from "@/lib/auth";
import { canReadHr } from "@/lib/hrAccess";
import { AUTO_PRINT_SCRIPT } from "@/lib/printStyles";
import { getCompanyBrandingUrls } from "@/lib/companyBranding";
import { PrintBackLink } from "@/components/PrintBackLink";
import { SalarySheetDoc, type SalarySheetDocRow } from "@/components/print/SalarySheetDoc";
import { EMPLOYEE_TYPE_LABELS } from "@/lib/hrRules";
import { minutesLabel } from "@/lib/hrDayCalc";
import { days, sheetLabel } from "@/lib/hrSalary";
import type { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase.from("hr_salary_sheets").select("sheet_no").eq("id", id).maybeSingle();
  return { title: data?.sheet_no ? `Salary Sheet ${data.sheet_no}` : "Salary Sheet" };
}

export default async function SalarySheetPrintPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ autoprint?: string }>;
}) {
  const user = await getCurrentUser();
  if (!canReadHr(user)) redirect("/");
  const { id } = await params;
  const { autoprint } = await searchParams;

  const supabase = await createClient();
  const [{ data: sheet }, { data: lines }, { data: company }] = await Promise.all([
    supabase.from("hr_salary_sheets").select("*").eq("id", id).maybeSingle(),
    supabase.from("hr_salary_lines").select("*, hr_employees(code, full_name, designation)").eq("sheet_id", id),
    supabase.from("company").select("*").maybeSingle(),
  ]);
  if (!sheet) notFound();
  const { logoUrl } = await getCompanyBrandingUrls(supabase, company, { signature: false, stamp: false });

  const lineIds = (lines ?? []).map((l) => l.id);
  const { data: lineCharges } = lineIds.length
    ? await supabase.from("hr_salary_line_charges").select("line_id, name, amount").in("line_id", lineIds).order("created_at")
    : { data: [] };
  const chargesByLine = new Map<string, { name: string; amount: number }[]>();
  for (const c of lineCharges ?? []) {
    if (Number(c.amount) <= 0) continue;
    chargesByLine.set(c.line_id, [...(chargesByLine.get(c.line_id) ?? []), { name: c.name, amount: Number(c.amount) }]);
  }

  type Emp = { code: string; full_name: string; designation: string | null };
  const sorted = [...(lines ?? [])].sort((a, b) => (a.hr_employees as unknown as Emp).full_name.localeCompare((b.hr_employees as unknown as Emp).full_name));
  const rows: SalarySheetDocRow[] = sorted.map((l) => {
    const e = l.hr_employees as unknown as Emp;
    return {
      name: e.full_name,
      code: e.code,
      designation: e.designation,
      typeLabel: EMPLOYEE_TYPE_LABELS[l.employee_type],
      rateLabel: l.pay_basis === "per_minute" ? `Rs ${Number(l.rate)}/min` : l.pay_basis === "per_day" ? `Rs ${Number(l.rate).toLocaleString()}/day` : `Rs ${Number(l.rate).toLocaleString()}/month`,
      daysLabel: `${days(l.present_days)}/${days(l.working_days)}`,
      absentLabel: `A ${days(l.absent_days)}`,
      lates: l.late_count,
      otLabel: minutesLabel(l.ot_minutes),
      base: Number(l.base_pay),
      ot: Number(l.ot_pay),
      cuts: Number(l.late_deduction) + Number(l.early_deduction) + Number(l.sandwich_deduction),
      bonus: Number(l.bonus),
      otherCut: Number(l.other_deduction),
      fixedCharges: chargesByLine.get(l.id) ?? [],
      gross: Number(l.gross),
      advance: Number(l.advance_recovery),
      net: Number(l.net),
      note: l.adjustment_note,
    };
  });
  const sum = (k: "base" | "ot" | "cuts" | "bonus" | "otherCut") => rows.reduce((t, r) => t + r[k], 0);

  return (
    <>
      {autoprint !== "0" && <PrintBackLink href={`/hr/salary/${id}`} />}
      <SalarySheetDoc
        sheetNo={sheet.sheet_no}
        label={sheetLabel(sheet)}
        periodFrom={sheet.period_from}
        periodTo={sheet.period_to}
        status={sheet.status}
        paidOn={sheet.paid_on}
        note={sheet.note}
        rows={rows}
        totals={{
          base: sum("base"),
          ot: sum("ot"),
          cuts: sum("cuts"),
          bonus: sum("bonus"),
          otherCut: sum("otherCut"),
          fixedCharges: sorted.reduce((t, l) => t + Number(l.fixed_charges_total), 0),
          gross: Number(sheet.gross_total),
          advance: Number(sheet.advance_total),
          net: Number(sheet.net_total),
        }}
        company={company}
        logoUrl={logoUrl}
      />
      <script dangerouslySetInnerHTML={{ __html: AUTO_PRINT_SCRIPT }} />
    </>
  );
}
