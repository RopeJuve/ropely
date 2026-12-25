import { describe, expect, it } from "vitest";

import { siteCopy } from "@/content/copy";
import { approvedLanguages, shareLocales, type SiteLanguage } from "@/content/languages";
import { modes, open, openMissing, pageAddress, pagePaths, prefixes, publicAddress } from "@/site-check/site";

const isApproved = (language: SiteLanguage) => approvedLanguages.includes(language);

const contentOf = (page: Document, selector: string) => page.querySelector(selector)?.getAttribute("content");

/** the addresses a page offers search engines, each written in full */
function searchLinksOn(page: Document) {
  const links = (selector: string) =>
    Array.from(page.querySelectorAll(selector), (link) => ({
      hreflang: link.getAttribute("hreflang") ?? "",
      href: new URL(link.getAttribute("href") ?? "").href,
    }));
  return { canonical: links("link[rel=canonical]").map(({ href }) => href), versions: links("link[rel=alternate]") };
}

/** what search results and shared links show for each page; a new page is added here */
const shown: Record<
  string,
  (language: SiteLanguage) => Record<"title" | "description" | "share" | "shareText", string>
> = {
  "/": (language) => {
    const { title, description, shareTitle, shareDescription } = siteCopy[language].home.meta;
    return { title, description, share: shareTitle, shareText: shareDescription };
  },
  "/products/plate-vista": (language) => {
    const { title, description } = siteCopy[language].plateVista.meta;
    return { title, description, share: title, shareText: description };
  },
};

describe.each(modes)("$name", ({ build, served }) => {
  const pages = served.flatMap((language) =>
    pagePaths.map((path) => ({ language, path, address: pageAddress(language, path) })),
  );

  describe.each(pages)("$address", ({ language, path, address }) => {
    it("names its own full address as the canonical one", async () => {
      const { page } = await open(build, address);

      expect(searchLinksOn(page).canonical).toEqual([publicAddress(build, address)]);
    });

    it("names the page in every approved language, or none while its own is a draft", async () => {
      const { page } = await open(build, address);
      const { versions } = searchLinksOn(page);
      const expected = isApproved(language) ? approvedLanguages : [];
      const unmatched = versions.filter(({ hreflang }) => hreflang === "x-default");

      expect(versions.filter((version) => !unmatched.includes(version)).map(({ href }) => href)).toHaveLength(
        expected.length,
      );
      expect(versions.map(({ href }) => href)).toEqual(
        expect.arrayContaining(expected.map((version) => publicAddress(build, pageAddress(version, path)))),
      );
      expect(unmatched.map(({ href }) => href)).toEqual(
        isApproved(language) && isApproved("de") ? [publicAddress(build, path)] : [],
      );
    });

    it("names only versions that search engines may list, in the language given, and that name it back", async () => {
      const { page } = await open(build, address);

      for (const { hreflang, href } of searchLinksOn(page).versions) {
        const version = await open(build, new URL(href).pathname);

        expect(version.status, href).toBe(200);
        expect(version.hiddenFromSearch, href).toBe(false);
        if (hreflang !== "x-default") expect(version.language, href).toBe(hreflang);
        expect(searchLinksOn(version.page).canonical, href).toEqual([href]);
        expect(searchLinksOn(version.page).versions, href).toEqual(searchLinksOn(page).versions);
      }
    });

    it("is described in its own language in search results and shared links", async () => {
      const { page } = await open(build, address);

      expect({
        title: page.title,
        description: contentOf(page, "meta[name=description]"),
        share: contentOf(page, 'meta[property="og:title"]'),
        shareText: contentOf(page, 'meta[property="og:description"]'),
      }).toEqual(shown[path]?.(language));
      expect(contentOf(page, 'meta[property="og:locale"]')).toBe(shareLocales[language]);
    });
  });

  it.each(served.map((language) => `${prefixes[language]}/no-such-page`))(
    "claims no page's address on the 404 at %s",
    async (address) => {
      expect(await openMissing(build, address)).toMatchObject({ status: 404, namesAnAddress: false });
    },
  );
});
