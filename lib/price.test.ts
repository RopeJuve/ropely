import { describe, expect, it } from "vitest";

import { websitePrices } from "@/content/pricing";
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
      landing: { build: "€350", careMonthly: "€53", firstYear: "€986" },
      business: { build: "€1,250", careMonthly: "€71", firstYear: "€2,102" },
      businessPlus: { build: "€1,790", careMonthly: "€89", firstYear: "€2,858" },
    });
  });
});

describe("websitePrices", () => {
  // adding a number's digits until one is left gives its remainder by 9
  it.each(Object.entries(websitePrices))("keeps the digits of both %s prices adding up to 8", (_, price) => {
    expect(price.build % 9).toBe(8);
    expect(price.careMonthly % 9).toBe(8);
  });
});
