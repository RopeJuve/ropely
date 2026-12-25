import { describe, expect, it } from "vitest";

import { languageTags, modes, open, pageAddress, pagesIn } from "@/site-check/site";

describe.each(modes)("the language switcher on $name", ({ build, served }) => {
  const pages = pagesIn(served);

  it.each(pages)("links $address to the same page in every published language", async ({ language, path, address }) => {
    const { page } = await open(build, address);
    const links = Array.from(page.querySelectorAll<HTMLAnchorElement>("a[hreflang]"), (link) => ({
      language: link.hreflang,
      lang: link.lang,
      address: link.getAttribute("href"),
      current: link.getAttribute("aria-current"),
    }));
    const expected = served.map((other) => ({
      language: languageTags[other],
      lang: languageTags[other],
      address: pageAddress(other, path),
      current: other === language ? "true" : null,
    }));

    // once in the header and once in the phone menu
    expect(links).toEqual([...expected, ...expected]);
  });
});
