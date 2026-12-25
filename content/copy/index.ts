import { de } from "@/content/copy/de";
import { en } from "@/content/copy/en";
import { mk } from "@/content/copy/mk";
import { sr } from "@/content/copy/sr";
import type { SiteCopy } from "@/content/copy/types";
import type { SiteLanguage } from "@/content/languages";

/**
 * Every site language's copy. Only `app/` reads this: a page takes one language's set and hands each section its
 * part, so no component picks a language and no visitor downloads another language's text.
 */
export const siteCopy: Record<SiteLanguage, SiteCopy> = { de, en, mk, sr };
