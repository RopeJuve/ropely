import { describe, expect, it } from "vitest";

import { selectPublished } from "@/lib/languages";

describe("selectPublished", () => {
  it("publishes approved languages, in the site's order", () => {
    expect(selectPublished(["sr", "de", "en"], false)).toEqual(["de", "en", "sr"]);
  });

  it("always publishes German, the default language", () => {
    expect(selectPublished(["en"], false)).toEqual(["de", "en"]);
    expect(selectPublished([], false)).toEqual(["de"]);
  });

  it("publishes every language for a preview", () => {
    expect(selectPublished(["en"], true)).toEqual(["de", "en", "mk", "sr"]);
  });
});
