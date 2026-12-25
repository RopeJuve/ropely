import { describe, expect, it } from "vitest";

import { searchLinks } from "@/lib/searchLinks";

describe("searchLinks", () => {
  it("names the page itself, every approved counterpart, and German for unmatched languages", () => {
    expect(searchLinks("en", "/products/plate-vista", ["en", "sr", "de", "mk"])).toEqual({
      canonical: "/en/products/plate-vista",
      languages: {
        de: "/products/plate-vista",
        en: "/en/products/plate-vista",
        mk: "/mk/products/plate-vista",
        "sr-Latn": "/sr/products/plate-vista",
        "x-default": "/products/plate-vista",
      },
    });
  });

  it("offers no version for unmatched languages while German is a draft", () => {
    expect(searchLinks("en", "/", ["en", "sr"])).toEqual({
      canonical: "/en",
      languages: { en: "/en", "sr-Latn": "/sr" },
    });
  });

  it("gives a draft its own address and no counterparts, as no page names it as one", () => {
    expect(searchLinks("de", "/", ["en"])).toEqual({ canonical: "/" });
    expect(searchLinks("mk", "/", ["de", "en"])).toEqual({ canonical: "/mk" });
  });
});
