import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: () => {} }) }));
vi.mock("@/app/actions/purchaseOrders", () => ({ changePurchaseOrderTypeAction: async () => ({ error: null }) }));

import { ChangePoTypeCard } from "./ChangePoTypeCard";

const props = { poId: "p1", warehouses: [{ id: "w1", name: "Work Shop" }], salesOrders: [] };

describe("ChangePoTypeCard", () => {
  it("shows the current type and a Change type link", () => {
    const html = renderToStaticMarkup(<ChangePoTypeCard {...props} currentType="general" />);
    expect(html).toContain("Purchase Type:");
    expect(html).toContain("General");
    expect(html).toContain("Change type");
  });
  it("shows the Stock label for a stock PO", () => {
    expect(renderToStaticMarkup(<ChangePoTypeCard {...props} currentType="stock" />)).toContain("Stock");
  });
});
