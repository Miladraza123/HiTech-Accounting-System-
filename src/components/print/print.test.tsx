import { describe, expect, it } from "vitest";
import { writeFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { QuotationDoc, type QuotationDocProps } from "@/components/print/QuotationDoc";
import { DcDoc, type DcDocProps } from "@/components/print/DcDoc";
import { ServiceInvoiceDoc, type ServiceInvoiceDocProps } from "@/components/print/ServiceInvoiceDoc";

const headerCompany = {
  name: "HiTech Engineering",
  phone: "+92 300 243 5659",
  phone2: "(+92) 21 351 586 14",
  email: "hitechengineering.pk1@gmail.com",
  email2: "hitechengineer.pk1.com",
  address: "R-74 Sector 31 B, KDA Employees Qouta Korangi, Near Industrial Area, Karachi.",
  ntn: "8890257-3",
  strn: "8890257-3",
};

const quotation: QuotationDocProps = {
  companyName: "HiTech Engineering",
  refNo: "HTE/TPFL/5412",
  date: "6-Oct-26",
  partyName: "Tri-Pack Films Limited",
  attn: "Mr. Atif Ali Tanoli",
  subject: "Quotation for supply of Spider,Coupling PR# 2400008883",
  lines: [{ description: "SPIDER,COUPLING,75,GEAR,RIM\nNylon Spider Coupling Pad\nType : GR-75\nImported", rate: 4800, qty: 4, unit: "NOS", tax_pct: 18, amount: 19200 }],
  subtotal: 19200,
  taxTotal: 3456,
  grandTotal: 22656,
  currency: "PKR",
  completionTime: "4 to 5 working week after receiving of purchase order",
  validityText: "7 DAYS",
  signatoryName: "MUHAMMAD ABBAS",
  headerCompany,
  logoUrl: process.env.LOGO ?? null,
  footerUrl: process.env.FTR ?? "/letterhead/footer.jpg",
  signatureUrl: process.env.SIG ?? null,
  stampUrl: null,
};

const invoice: ServiceInvoiceDocProps = {
  invoiceNo: "SRB 793",
  date: "6/10/2026",
  seller: { name: "HiTech Engineering", address: "R-74 Sector 31-B KDA Employees Quota Korangi Industrial Area, Karachi", phone: "0300-2435659", ntn: "8890257-3", sntn: "8890257-3" },
  buyer: { name: "Tri-Pack Films Ltd", address: "Plot # G-1to G-4,NW Industrial Zone Port Qasim Authority, Karachi", phone: "021-34720247-8", ntn: "0984495-3", sntn: "0984495-3" },
  clientPoNo: "4500101166",
  lines: [{ description: "Service at Chiller C/T # 02\nSR No.\nService at Chiller C/T # 02", qty: 1, rate: 350000, tax_pct: 15, amount: 350000 }],
  note: "Note: According to FBR Tax Laws please deduct 4% Income Tax U/s 153 (1) (b) (Engineering Services) and deposit in Government Treasury. After that please provide income tax challans.",
  signatoryName: "MUHAMMAD ABBAS",
  headerCompany,
  logoUrl: process.env.LOGO ?? null,
  footerUrl: process.env.FTR ?? "/letterhead/footer.jpg",
  signatureUrl: process.env.SIG ?? null,
  stampUrl: null,
};

describe("letterhead print documents", () => {
  it("quotation shows ref, attn, subject, the boxed totals and the terms", () => {
    const html = renderToStaticMarkup(<QuotationDoc {...quotation} />);
    if (process.env.DUMP_DIR) writeFileSync(`${process.env.DUMP_DIR}/quotation.html`, `<!doctype html><meta charset="utf-8"><body style="margin:0">${html}`);
    for (const t of ["HTE/TPFL/5412", "MR. ATIF ALI TANOLI", "SUBJECT: QUOTATION FOR SUPPLY OF SPIDER,COUPLING PR# 2400008883", "Dear Sir,", "4,800", "19,200", "ADD GST 18%", "PKR. 3,456", "PKR. 22,656", "JOB COMPLETION TIME:", "7 DAYS", "FOR HITECH ENGINEERING", "MUHAMMAD ABBAS"]) {
      expect(html).toContain(t);
    }
  });

  it("quotation prints the Terms & Conditions as typed, and nothing when they are empty", () => {
    const withTerms = renderToStaticMarkup(<QuotationDoc {...quotation} terms={"1. Prices are ex-works.\n2. Delivery after advance."} />);
    expect(withTerms).toContain("TERMS &amp; CONDITIONS:");
    expect(withTerms).toContain("1. Prices are ex-works.");
    expect(withTerms).toContain("2. Delivery after advance.");
    for (const empty of [null, "", "   \n "]) {
      expect(renderToStaticMarkup(<QuotationDoc {...quotation} terms={empty} />)).not.toContain("TERMS &amp; CONDITIONS");
    }
    expect(renderToStaticMarkup(<QuotationDoc {...quotation} />)).not.toContain("TERMS &amp; CONDITIONS");
  });

  it("quotation hides Attn and the terms rows that are empty, and splits the GST by rate when rates differ", () => {
    const html = renderToStaticMarkup(
      <QuotationDoc
        {...quotation}
        attn={null}
        completionTime={null}
        validityText={null}
        lines={[...quotation.lines, { description: "Labour", rate: 100, qty: 1, unit: null, tax_pct: 5, amount: 100 }]}
        subtotal={19300}
        taxTotal={3461}
        grandTotal={22761}
      />
    );
    expect(html).not.toContain("ATTN");
    expect(html).not.toContain("JOB COMPLETION TIME");
    expect(html).not.toContain("VALIDITY OF QUOTATION");
    expect(html).not.toContain("ADD GST<");
    expect(html).toContain("ADD GST 5% (on 100)");
  });

  it("service invoice shows both parties, the PO number, the per-line tax and the totals", () => {
    const html = renderToStaticMarkup(<ServiceInvoiceDoc {...invoice} />);
    if (process.env.DUMP_DIR) writeFileSync(`${process.env.DUMP_DIR}/invoice.html`, `<!doctype html><meta charset="utf-8"><body style="margin:0">${html}`);
    for (const t of ["SST INVOICE", "INVOICE # SRB 793", "6/10/2026", "Tri-Pack Films Ltd", "4500101166", "SERVICE REQUIRED", "350,000", "52,500", "402,500", "FBR Tax Laws", "FOR HITECH ENGINEERING"]) {
      expect(html).toContain(t);
    }
  });

  it("builds the header from the company profile: both phones, both emails, address, NTN and STRN apart", () => {
    const html = renderToStaticMarkup(<QuotationDoc {...quotation} />);
    for (const t of ["+92 300 243 5659", "(+92) 21 351 586 14", "hitechengineering.pk1@gmail.com", "hitechengineer.pk1.com", "R-74 Sector 31 B", "NTN: 8890257-3", "STRN: 8890257-3"]) {
      expect(html).toContain(t);
    }
  });

  it("leaves out the header lines the company profile does not have, and has no footer banner without an image", () => {
    const html = renderToStaticMarkup(
      <ServiceInvoiceDoc {...invoice} headerCompany={{ ...headerCompany, phone2: null, email2: null, strn: null }} footerUrl={null} />
    );
    expect(html).not.toContain("(+92) 21 351 586 14");
    expect(html).not.toContain("hitechengineer.pk1.com");
    expect(html).not.toContain("STRN:");
    expect(html).toContain("NTN: 8890257-3");
    expect(html).not.toContain('class="lh-footer"');
  });

  const dc: DcDocProps = {
    dcNo: "DC-202627-0012",
    date: "10-October-2026",
    partyName: "DP World (QICT)",
    refNo: "26.24833",
    project: "Berth 5 Crane Repair",
    lines: [
      { qty: 1, unit: "NOS", description: "Color", remarks: null },
      { qty: 1, unit: "NOS", description: "Brush", remarks: "Imported" },
      { qty: 60, unit: "NOS", description: "Nut\nSize: 60mm", remarks: null },
    ],
    remarks: null,
    company: headerCompany,
    logoUrl: process.env.LOGO ?? null,
    tagline: "Quality & Safety is our Priority",
    signatureUrl: process.env.SIG ?? null,
    stampUrl: null,
  };

  it("delivery challan follows the pre-printed form: fields, ruled rows, watermark and the three sign-offs, no prices", () => {
    const html = renderToStaticMarkup(<DcDoc {...dc} />);
    if (process.env.DUMP_DIR) writeFileSync(`${process.env.DUMP_DIR}/dc.html`, `<!doctype html><meta charset="utf-8"><body style="margin:0">${html}`);
    for (const t of ["DELIVERY CHALLAN", "DC-202627-0012", "10-October-2026", "DP World (QICT)", "Ref/PO Number:", "26.24833", "Project:", "Berth 5 Crane Repair", "Qty.", "Descriptions", "Remarks", "60 NOS", "Imported", "Quality &amp; Safety is our Priority", "Prepared By", "Authorized By", "Received By", "NTN: 8890257-3", "STRN: 8890257-3"]) {
      expect(html).toContain(t);
    }
    expect(html).not.toMatch(/Rate|Amount|Price/);
    // 3 filled + 12 blank rows to reach the 15 ruled rows of the form
    expect((html.match(/class="r"/g) ?? []).length).toBe(15);
  });

  it("delivery challan prints the Project line empty when there is no project", () => {
    const html = renderToStaticMarkup(<DcDoc {...dc} project={null} />);
    expect(html).toContain("Project:");
    expect(html).not.toContain("Berth 5 Crane Repair");
  });

  it("delivery challan grows past 15 rows when the challan has more lines, and omits the watermark text when there is no tagline", () => {
    const many = Array.from({ length: 18 }, (_, i) => ({ qty: i + 1, unit: null, description: `Item ${i + 1}`, remarks: null }));
    const html = renderToStaticMarkup(<DcDoc {...dc} lines={many} tagline={null} refNo={null} />);
    expect((html.match(/class="r"/g) ?? []).length).toBe(18);
    expect(html).not.toContain('class="wm-text"');
  });
});

describe("Quotation GST split by rate", () => {
  const L = (d: string, a: number, t: number) => ({ description: d, rate: a, qty: 1, unit: "NOS", tax_pct: t, amount: a });
  const lines = [L("Item 1", 200000, 15), L("Item 2", 50000, 18), L("Item 3", 45000, 10), L("Item 4", 67000, 15)];
  const mixed: QuotationDocProps = { ...quotation, lines, subtotal: 362000, taxTotal: 53550, grandTotal: 415550 };

  it("shows each rate with its base and GST, lowest rate first, plus the total GST", () => {
    const html = renderToStaticMarkup(<QuotationDoc {...mixed} />);
    const i10 = html.indexOf("ADD GST 10% (on 45,000)");
    const i15 = html.indexOf("ADD GST 15% (on 267,000)");
    const i18 = html.indexOf("ADD GST 18% (on 50,000)");
    expect(i10).toBeGreaterThan(-1);
    expect(i15).toBeGreaterThan(i10);
    expect(i18).toBeGreaterThan(i15);
    expect(html).toContain("4,500");
    expect(html).toContain("40,050");
    expect(html).toContain("9,000");
    expect(html).toContain("TOTAL GST");
    expect(html).toContain("53,550");
    expect(html).toContain("415,550");
    expect(html).toContain("15%");
  });
  it("falls back to one GST row if the split does not add up to the saved GST total", () => {
    const html = renderToStaticMarkup(<QuotationDoc {...mixed} taxTotal={50000} grandTotal={412000} />);
    expect(html).not.toContain("(on ");
    expect(html).toContain("ADD GST<");
  });
  it("keeps the single-line GST when every item has the same rate", () => {
    const one = { ...quotation, lines: [L("A", 100000, 18), L("B", 50000, 18)], subtotal: 150000, taxTotal: 27000, grandTotal: 177000 };
    const html = renderToStaticMarkup(<QuotationDoc {...one} />);
    expect(html).toContain("ADD GST 18%");
    expect(html).not.toContain("TOTAL GST");
    expect(html).not.toContain("(on ");
  });

  it("service invoice prints the heading of the work instead of SERVICE REQUIRED when one is written", () => {
    expect(renderToStaticMarkup(<ServiceInvoiceDoc {...invoice} />)).toContain("SERVICE REQUIRED");
    const html = renderToStaticMarkup(<ServiceInvoiceDoc {...invoice} heading="Floor Rehabilitation of Export Examiner Porta Cabin" />);
    expect(html).toContain("Floor Rehabilitation of Export Examiner Porta Cabin");
    expect(html).not.toContain("SERVICE REQUIRED");
    expect(renderToStaticMarkup(<ServiceInvoiceDoc {...invoice} heading="   " />)).toContain("SERVICE REQUIRED");
  });
});
