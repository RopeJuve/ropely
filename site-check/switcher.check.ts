import { describe, expect, it } from "vitest";

import { modes, open, pageAddress, pagePaths } from "@/site-check/site";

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
      language: other,
      lang: other,
      address: pageAddress(other, path),
      current: other === language ? "true" : null,
    }));

    // once in the header and once in the phone menu
    expect(links).toEqual([...expected, ...expected]);
  });
});
