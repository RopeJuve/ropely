import type { Metadata } from "next";

import {
  approvedLanguages,
  defaultLanguage,
  languageTags,
  siteLanguages,
  type SiteLanguage,
} from "@/content/languages";
import { addressIn } from "@/lib/address";

/**
 * What a page tells search engines about its address: its own, and the same page in every approved language, with
 * German for visitors whose language has no version.
 *
 * Drafts are served with `noindex`, so no page may offer one: while German is a draft there is no version for unmatched
 * languages, and a draft itself names only its own address, because these links count only when both pages make them.
 *
 * Set it on pages, never in the layout: the 404 would inherit it.
 */
export function searchLinks(
  language: SiteLanguage,
  path: string,
  approved: readonly SiteLanguage[] = approvedLanguages,
): NonNullable<Metadata["alternates"]> {
  const canonical = addressIn(language, path);
  if (!approved.includes(language)) return { canonical };

  const versions = siteLanguages
    .filter((version) => approved.includes(version))
    .map((version) => [languageTags[version], addressIn(version, path)] as const);
  const unmatched = approved.includes(defaultLanguage) ? { "x-default": addressIn(defaultLanguage, path) } : {};
  return { canonical, languages: { ...Object.fromEntries(versions), ...unmatched } };
}
