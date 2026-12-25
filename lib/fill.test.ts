import { describe, expect, it } from "vitest";

import { fill } from "@/lib/fill";

describe("fill", () => {
  it("puts each value in the place the sentence gives it", () => {
    expect(fill("{done} of {total} steps", { done: 2, total: 6 })).toBe("2 of 6 steps");
    expect(fill("Von {total} Schritten: {done}", { done: 2, total: 6 })).toBe("Von 6 Schritten: 2");
  });

  it("keeps a visitor's own words as typed, even when they look like a placeholder", () => {
    expect(fill("From {name}, {company}", { name: "{company} $&", company: "Café Weber" })).toBe(
      "From {company} $&, Café Weber",
    );
  });
});
