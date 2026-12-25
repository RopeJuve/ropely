import { describe, expect, it } from "vitest";

import type { SiteLanguage } from "@/content/languages";
import { modes, open, pageAddress, pagePaths } from "@/site-check/site";

/** written out rather than taken from content/languages.ts, so the check doesn't repeat its mistakes */
const tags: Record<SiteLanguage, string> = { de: "de", en: "en", mk: "mk", sr: "sr-Latn" };

describe.each(modes)("the language switcher on $name", ({ build, served }) => {
  const pages = served.flatMap((language) =>
    pagePaths.map((path) => ({ language, path, address: pageAddress(language, path) })),
  );

  it.each(pages)("links $address to the same page in every published language", async ({ language, path, address }) => {
    const { page } = await open(build, address);
    const links = Array.from(page.querySelectorAll<HTMLAnchorElement>("a[hreflang]"), (link) => ({
      language: link.hreflang,
      lang: link.lang,
      address: link.getAttribute("href"),
      current: link.getAttribute("aria-current"),
    }));
    const expected = served.map((other) => ({
      language: tags[other],
      lang: tags[other],
      address: pageAddress(other, path),
      current: other === language ? "true" : null,
    }));

    // once in the header and once in the phone menu
    expect(links).toEqual([...expected, ...expected]);
  });
});
