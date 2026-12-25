import { notFound } from "next/navigation";
import { language as languageSegment } from "next/root-params";

import { defaultLanguage, type SiteLanguage } from "@/content/languages";
import { publishedLanguages } from "@/lib/languages";

async function servedLanguage(): Promise<SiteLanguage | undefined> {
  const segment = await languageSegment();
  return publishedLanguages.find((language) => language === segment);
}

/** the language of the address, for a page; an address that names no published language is a 404 */
export async function pageLanguage(): Promise<SiteLanguage> {
  return (await servedLanguage()) ?? notFound();
}

/** the language of the address, for what also surrounds a 404; German where the address names no published language */
export async function layoutLanguage(): Promise<SiteLanguage> {
  return (await servedLanguage()) ?? defaultLanguage;
}
