import { describe, it, expect } from "vitest";
import { labelSuggestions, parseCostAmount, totalOtherCost } from "./otherCosts";

describe("otherCosts", () => {
  it("totals to the paisa", () => {
    expect(totalOtherCost([{ amount: 54000 }, { amount: 8900 }])).toBe(62900);
    expect(totalOtherCost([{ amount: 0.1 }, { amount: 0.2 }])).toBe(0.3);
    expect(totalOtherCost([])).toBe(0);
  });
  it("parses an amount: above zero, up to 2 decimals, commas allowed, junk refused", () => {
    expect(parseCostAmount("54,000")).toBe(54000);
    expect(parseCostAmount(" 8900.5 ")).toBe(8900.5);
    for (const bad of ["", "0", "-5", "12.345", "abc", "1e3"]) expect(parseCostAmount(bad)).toBeUndefined();
  });
  it("suggests the labels already used, most used first", () => {
    expect(labelSuggestions([{ label: "Petrol" }, { label: "Labour charges" }, { label: "Petrol" }, { label: " " }])).toEqual(["Petrol", "Labour charges"]);
  });
});
