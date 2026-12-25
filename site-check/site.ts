import { inject } from "vitest";

import { approvedLanguages, siteLanguages, type SiteLanguage } from "@/content/languages";
import { products } from "@/content/products";
import { siteUrls } from "@/site-check/siteUrls";

/** where each build of the site is served while the checks run */
export type SiteAddresses = { published: string; preview: string };

declare module "vitest" {
  // eslint-disable-next-line @typescript-eslint/consistent-type-definitions -- only an interface can be extended here
  export interface ProvidedContext {
    siteAddresses: SiteAddresses;
  }
}

type Mode = {
  name: string;
  build: keyof SiteAddresses;
  /** the languages visitors can reach, and those they can't */
  served: readonly SiteLanguage[];
  missing: readonly SiteLanguage[];
};

/** worked out here rather than taken from lib/languages.ts, so the checks don't repeat its mistakes */
export const isApproved = (language: SiteLanguage) => approvedLanguages.includes(language);

const isPublic = (language: SiteLanguage) => language === "de" || isApproved(language);

/** both ways the site can be built; run a group of checks for each with `describe.each(modes)` */
export const modes: readonly Mode[] = [
  {
    name: "the published site",
    build: "published",
    served: siteLanguages.filter(isPublic),
    missing: siteLanguages.filter((language) => !isPublic(language)),
  },
  { name: "a preview", build: "preview", served: siteLanguages, missing: [] },
];

/** written out rather than taken from lib/address.ts, so the checks don't repeat its mistakes */
export const prefixes: Record<SiteLanguage, string> = { de: "", en: "/en", mk: "/mk", sr: "/sr" };

/** how each language is named in `lang` and `hreflang`, written out rather than taken from content/languages.ts */
export const languageTags: Record<SiteLanguage, string> = { de: "de", en: "en", mk: "mk", sr: "sr-Latn" };

/** every page's path; a new page that isn't a product is added here */
export const pagePaths: readonly string[] = ["/", ...products.map((product) => product.href)];

/** a page's address in a language */
export const pageAddress = (language: SiteLanguage, path: string) =>
  path === "/" ? prefixes[language] || "/" : `${prefixes[language]}${path}`;

/** every page in each of these languages */
export const pagesIn = (languages: readonly SiteLanguage[]) =>
  languages.flatMap((language) => pagePaths.map((path) => ({ language, path, address: pageAddress(language, path) })));

/** the full public address of an address on the site, as search engines are given it */
export const publicAddress = (build: keyof SiteAddresses, address: string) => new URL(address, siteUrls[build]).href;

/** requests an address as it is, without following a redirect */
export function request(build: keyof SiteAddresses, address: string, headers: Record<string, string> = {}) {
  return fetch(`${inject("siteAddresses")[build]}${address}`, { redirect: "manual", headers });
}

/** requests an address and reads the page it answers with */
export async function open(build: keyof SiteAddresses, address: string, headers?: Record<string, string>) {
  const response = await request(build, address, headers);
  const page = new DOMParser().parseFromString(await response.text(), "text/html");
  return {
    status: response.status,
    headers: response.headers,
    page,
    language: page.documentElement.lang,
    hiddenFromSearch: page.querySelector('meta[name="robots"]')?.getAttribute("content")?.includes("noindex") ?? false,
  };
}

const searchLink = /"rel":"(?:canonical|alternate)"/;

/**
 * Requests an address that has no page. Next.js answers those with an empty document and the 404 page as data, which
 * the browser renders, so its language and links are read from that data.
 */
export async function openMissing(build: keyof SiteAddresses, address: string) {
  const { status, page, hiddenFromSearch } = await open(build, address);
  const data = Array.from(page.scripts, ({ text }) => /^self\.__next_f\.push\(\[1,(".*")\]\)$/.exec(text)?.[1])
    .map((chunk) => (chunk ? String(JSON.parse(chunk)) : ""))
    .join("");
  return {
    status,
    hiddenFromSearch,
    language: /"html",null,\{"lang":"([\w-]+)"/.exec(data)?.[1],
    // in the document's head, or in the data the browser adds to it
    namesAnAddress: page.querySelector("link[rel=canonical], link[rel=alternate]") !== null || searchLink.test(data),
    links: Array.from(data.matchAll(/"href":"([^"]+)"/g), ([, href]) => href),
  };
}

/**
 * The addresses on this site that a page links to, with their sections. Links to other languages carry `hreflang`
 * and are left out.
 */
export function internalLinks(page: Document): string[] {
  const links = Array.from(page.querySelectorAll("a[href]:not([hreflang])"), (link) => link.getAttribute("href") ?? "");
  return [...new Set(links.filter((href) => href.startsWith("/") || href.startsWith("#")))];
}
