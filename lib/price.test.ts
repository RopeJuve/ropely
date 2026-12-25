import { describe, expect, it } from "vitest";

import { formatPrice } from "@/lib/price";

describe("formatPrice", () => {
  it("puts the euro sign first in English", () => {
    expect(formatPrice(590, "en")).toBe("€590");
  });

  it.each(["de", "mk", "sr"] as const)("puts the euro sign last, on the same line, in %s", (language) => {
    expect(formatPrice(590, language)).toBe("590\u00a0€");
  });
});
