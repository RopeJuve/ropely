import { describe, expect, it } from "vitest";

import { siteLanguages } from "@/content/languages";
import {
  internalLinks,
  isApproved,
  languageTags,
  modes,
  open,
  openMissing,
  pageAddress,
  pagePaths,
  pagesIn,
  prefixes,
  request,
} from "@/site-check/site";

describe.each(modes)("$name", ({ build, served, missing }) => {
  const pages = pagesIn(served);

  describe.each(pages)("$address", ({ language, path, address }) => {
    it("is a prerendered page that declares its language", async () => {
      const { status, headers, language: declared } = await open(build, address);

      expect(status).toBe(200);
      expect(declared).toBe(languageTags[language]);
      expect(headers.get("x-nextjs-prerender")).toContain("1");
    });

    it("is hidden from search engines only while its language is unapproved", async () => {
      const { hiddenFromSearch } = await open(build, address);

      expect(hiddenFromSearch).toBe(!isApproved(language));
    });

    it("links to pages and sections that exist, in the same language", async () => {
      const { page } = await open(build, address);
      const links = internalLinks(page);

      expect(links.length).toBeGreaterThan(5);
      for (const href of links) {
        const target = new URL(href, `http://site${address}`);
        const linked = await open(build, target.pathname);

        expect(linked.status, href).toBe(200);
        expect(linked.language, href).toBe(languageTags[language]);
        if (target.hash) expect(linked.page.getElementById(target.hash.slice(1)), href).not.toBeNull();
      }
    });

    it("has the same sections and links as the German page", async () => {
      const sections = (page: Document) => Array.from(page.querySelectorAll("section[id]"), (section) => section.id);
      const withoutPrefix = (href: string) => href.replace(new RegExp(`^${prefixes[language]}(?=[/#]|$)`), "");
      const homeIsSlash = (href: string) => href.replace(/^(?=#|$)/, "/");
      const { page } = await open(build, address);
      const { page: german } = await open(build, path);

      expect(sections(page)).toEqual(sections(german));
      expect(
        internalLinks(page).map((href) => (href.startsWith("#") ? href : homeIsSlash(withoutPrefix(href)))),
      ).toEqual(internalLinks(german));
    });

    it("ignores the browser's language, location and cookies, and sets no cookie", async () => {
      const visitor = {
        "accept-language": "mk,sr;q=0.9,en;q=0.8",
        "x-country": "MK",
        "x-nf-geo": btoa(JSON.stringify({ country: { code: "MK" } })),
        cookie: "NEXT_LOCALE=sr; nf_lang=sr; nf_country=RS",
      };
      const { status, headers, language: declared } = await open(build, address, visitor);

      expect(status).toBe(200);
      expect(declared).toBe(languageTags[language]);
      expect(headers.get("set-cookie")).toBeNull();
      expect(headers.get("vary") ?? "").not.toMatch(/accept-language|cookie/i);
    });
  });

  it.each([
    ["/de", "/"],
    ["/de?from=card", "/?from=card"],
    ["/de/products/plate-vista", "/products/plate-vista"],
    ["/de/products/plate-vista?from=card", "/products/plate-vista?from=card"],
    ["/de/no-such-page", "/no-such-page"],
  ])("redirects %s to %s for good", async (address, destination) => {
    const response = await request(build, address);
    const location = new URL(response.headers.get("location") ?? "", response.url);

    expect(response.status).toBe(308);
    expect(`${location.pathname}${location.search}`).toBe(destination);
    expect(location.origin).toBe(new URL(response.url).origin);
  });

  const unknownPaths = ["/no-such-page", "/products", "/products/no-such-product/part"];

  it.each(
    served.flatMap((language) => unknownPaths.map((path) => [`${prefixes[language]}${path}`, language] as const)),
  )("answers %s with the 404 page in %s", async (address, language) => {
    const missingPage = await openMissing(build, address);

    expect(missingPage).toMatchObject({
      status: 404,
      language: languageTags[language],
      hiddenFromSearch: true,
    });
    // the ways back stay in that language
    expect(missingPage.links).toEqual(expect.arrayContaining(pagePaths.map((path) => pageAddress(language, path))));
  });

  it.each([
    ...missing.flatMap((language) => pagePaths.map((path) => pageAddress(language, path))),
    ...missing.map((language) => `${prefixes[language]}/no-such-page`),
    "/fr",
    "/enquiries",
    "/english/products/plate-vista",
    "/EN",
  ])("answers %s with the German 404 page", async (address) => {
    expect(await openMissing(build, address)).toMatchObject({ status: 404, language: "de", hiddenFromSearch: true });
  });

  it.each(
    served.flatMap((language) =>
      ["/%E0%A4%A", "/%zz/part", "/products/plate-vista/%FF"].map(
        (path) => [`${prefixes[language]}${path}`, language] as const,
      ),
    ),
  )("answers %s, which can't be decoded, with the 404 page in %s", async (address, language) => {
    expect(await openMissing(build, address)).toMatchObject({
      status: 404,
      language: languageTags[language],
      hiddenFromSearch: true,
    });
  });

  it("names no missing language on any page", async () => {
    for (const { address } of pages) {
      const { page } = await open(build, address);
      const mentioned = Array.from(page.querySelectorAll("[href]"), (element) => element.getAttribute("href") ?? "");
      for (const language of missing) {
        const itsAddress = new RegExp(`^(https?://[^/]+)?${prefixes[language]}([/?#]|$)`);
        expect(mentioned.filter((href) => itsAddress.test(href))).toEqual([]);
      }
    }
  });

  it("still serves the site's own files", async () => {
    const { page } = await open(build, "/");
    const files = Array.from(
      page.querySelectorAll("script[src], link[rel=stylesheet], link[rel=icon], img"),
      (element) => element.getAttribute("src") ?? element.getAttribute("href") ?? "",
    );

    expect(files.some((file) => file.startsWith("/icon.svg"))).toBe(true);
    expect(files.some((file) => file.startsWith("/_next/image"))).toBe(true);
    for (const file of [...files, "/products/plate-vista/logo.svg", "/products/plate-vista/desktop-board-rail.png"]) {
      const response = await request(build, file);
      expect(response.status, file).toBe(200);
      expect(response.headers.get("content-type"), file).not.toContain("text/html");
    }
  });
});

it("checks every site language in a preview", () => {
  expect(modes.find(({ build }) => build === "preview")?.served).toEqual([...siteLanguages]);
});
