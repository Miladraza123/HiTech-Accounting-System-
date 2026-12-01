import { describe, it, expect } from "vitest";
import { planPages } from "./pdfPaging";

const base = { pageHeight: 1000, margin: 50, headerHeight: 0 };

describe("planPages", () => {
  it("is one page when everything fits", () => {
    expect(planPages({ ...base, totalHeight: 900, breaks: [300, 900] })).toEqual([{ start: 0, end: 900, header: false }]);
  });
  it("cuts between rows, never through one", () => {
    const breaks = [100, 300, 500, 700, 900, 940, 1100, 1300, 1500, 1700, 1900, 2100];
    const pages = planPages({ ...base, totalHeight: 2100, breaks });
    expect(pages[0]).toEqual({ start: 0, end: 940, header: false }); // capacity 950: last break at or under it
    for (const p of pages.slice(0, -1)) expect(breaks).toContain(p.end);
    expect(pages.at(-1)?.end).toBe(2100);
    expect(pages.every((p, i) => i === 0 || p.start === pages[i - 1].end)).toBe(true);
  });
  it("leaves room for the repeated header and the margins on later pages", () => {
    const pages = planPages({ pageHeight: 1000, margin: 50, headerHeight: 40, totalHeight: 3000, breaks: [] });
    expect(pages[0]).toEqual({ start: 0, end: 950, header: false });
    expect(pages[1]).toEqual({ start: 950, end: 950 + 860, header: true });
  });
  it("falls back to a plain cut when no break is usable, and always advances", () => {
    const pages = planPages({ ...base, totalHeight: 3000, breaks: [10, 20] });
    expect(pages.length).toBeGreaterThan(2);
    for (let i = 1; i < pages.length; i++) expect(pages[i].end).toBeGreaterThan(pages[i].start);
    expect(pages.at(-1)?.end).toBe(3000);
  });
  it("ignores a break that would leave the page mostly empty", () => {
    const pages = planPages({ ...base, totalHeight: 2000, breaks: [100, 940] , minFill: 0.5 });
    expect(pages[0].end).toBe(940);
    const pages2 = planPages({ ...base, totalHeight: 2000, breaks: [100] });
    expect(pages2[0].end).toBe(950);
  });
});
