import { describe, it, expect } from "vitest";
import { detailBullet, detailFigures, detailText } from "./quotationDetails";

const q = {
  id: "q1",
  description: "Complete dismantling/removal of old vinyl and plywood flooring including\nfasteners, adhesive and stacking debris at client designated location,\nFull 400 sq ft",
  qty: 1,
  unit: "JOB",
  rate: 318000,
};

describe("quotationDetails", () => {
  it("joins the title and the notes of a quotation item on one line", () => {
    expect(detailText(q.description)).toBe("Complete dismantling/removal of old vinyl and plywood flooring including fasteners, adhesive and stacking debris at client designated location, Full 400 sq ft");
    expect(detailText("  A \n\n B  ")).toBe("A B");
  });
  it("writes the quantity, unit, rate and amount", () => {
    expect(detailFigures(q)).toBe("1 JOB × 318,000 = 318,000");
    expect(detailFigures({ qty: "2.5", unit: null, rate: "100", amount: null })).toBe("2.5 × 100 = 250");
    expect(detailFigures({ qty: 3, unit: "KG", rate: 33.333, amount: 100 })).toBe("3 KG × 33.33 = 100");
  });
  it("makes one bullet per item", () => {
    expect(detailBullet(q)).toBe(`• ${detailText(q.description)} — 1 JOB × 318,000 = 318,000`);
  });
});
