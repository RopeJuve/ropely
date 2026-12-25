import { defaultLanguage, siteLanguages, type SiteLanguage } from "@/content/languages";

/*
 * Addresses on this site. A path ("/", "/products/plate-vista", "/#contact") names a page and is the same in every
 * language; its address adds the language's prefix, which German doesn't have (docs/adr/0001).
 */

const languagePrefix = new RegExp(`^/(?:${siteLanguages.join("|")})(?=[/?#]|$)`);

/** a prefix replaces the home page's bare slash: "/en#contact", not "/en/#contact" */
const withoutBareSlash = (path: string) => path.replace(/^\/(?=[?#]|$)/, "");

/** the address of `path` in a language: "/#contact" is "/en#contact" in English and "/#contact" in German */
export function addressIn(language: SiteLanguage, path: string): string {
  return language === defaultLanguage ? path : `/${language}${withoutBareSlash(path)}`;
}

/**
 * The path an address names, whatever its language: "/en#contact" is "/#contact". To find a page's counterpart, write
 * `addressIn(language, pathOf(address))`. It also accepts "/de", which `usePathname()` reports for German pages while
 * they are prerendered.
 */
export function pathOf(address: string): string {
  const rest = address.replace(languagePrefix, "");
  return rest.startsWith("/") ? rest : `/${rest}`;
}
