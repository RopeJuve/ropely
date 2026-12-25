import { describe, expect, it } from "vitest";

import { addressIn, pathOf } from "@/lib/address";

describe("addressIn", () => {
  it("leaves German addresses without a prefix", () => {
    expect(addressIn("de", "/")).toBe("/");
    expect(addressIn("de", "/products/plate-vista")).toBe("/products/plate-vista");
    expect(addressIn("de", "/#contact")).toBe("/#contact");
  });

  it("puts the other languages under their prefix", () => {
    expect(addressIn("en", "/")).toBe("/en");
    expect(addressIn("mk", "/products/plate-vista")).toBe("/mk/products/plate-vista");
  });

  it("keeps the section and the query", () => {
    expect(addressIn("sr", "/#contact")).toBe("/sr#contact");
    expect(addressIn("en", "/?from=card#pricing")).toBe("/en?from=card#pricing");
    expect(addressIn("en", "/products/plate-vista#how-it-works")).toBe("/en/products/plate-vista#how-it-works");
  });
});

describe("pathOf", () => {
  it("finds the same page's path from its address in any language", () => {
    expect(pathOf("/")).toBe("/");
    expect(pathOf("/mk")).toBe("/");
    expect(pathOf("/products/plate-vista")).toBe("/products/plate-vista");
    expect(pathOf("/en/products/plate-vista")).toBe("/products/plate-vista");
  });

  it("keeps the section and the query", () => {
    expect(pathOf("/sr#contact")).toBe("/#contact");
    expect(pathOf("/en?from=card#pricing")).toBe("/?from=card#pricing");
  });

  it("reads the prefix German pages have while they are prerendered", () => {
    expect(pathOf("/de")).toBe("/");
    expect(pathOf("/de/products/plate-vista")).toBe("/products/plate-vista");
  });

  it("only takes a whole segment for a language", () => {
    expect(pathOf("/enquiries")).toBe("/enquiries");
    expect(pathOf("/products/en")).toBe("/products/en");
  });
});
