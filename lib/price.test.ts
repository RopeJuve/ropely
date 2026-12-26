import { describe, expect, it } from "vitest";

import { formatPrice, formatWebsitePrices } from "@/lib/price";

describe("formatPrice", () => {
  it("puts the euro sign first in English", () => {
    expect(formatPrice(590, "en")).toBe("€590");
  });

  it.each(["de", "mk", "sr"] as const)("puts the euro sign last, on the same line, in %s", (language) => {
    expect(formatPrice(590, language)).toBe("590\u00a0€");
  });

  it.each(["de", "mk", "sr"] as const)("separates the thousands in %s", (language) => {
    expect(formatPrice(1190, language)).toBe("1.190\u00a0€");
  });
});

describe("formatWebsitePrices", () => {
  it("adds twelve months of care to the build price for the first year", () => {
    expect(formatWebsitePrices("en")).toEqual({
      landing: { build: "€390", careMonthly: "€29", firstYear: "€738" },
      business: { build: "€1,190", careMonthly: "€49", firstYear: "€1,778" },
      businessPlus: { build: "€1,790", careMonthly: "€79", firstYear: "€2,738" },
    });
  });
});
