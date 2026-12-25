// next.config.ts loads this file too, and its loader resolves @/ only from the project's root
// eslint-disable-next-line no-restricted-imports
import { approvedLanguages, defaultLanguage, siteLanguages, type SiteLanguage } from "../content/languages";

/** the preview setting; next.config.ts fixes its value while the site is built, for server and browser code alike */
const showUnapproved = process.env.SHOW_UNAPPROVED_LANGUAGES === "true";

/** the languages visitors can reach: the default one, every approved one and, for a preview, all of them */
export function selectPublished(approved: readonly SiteLanguage[], showAll: boolean): readonly SiteLanguage[] {
  return siteLanguages.filter((language) => showAll || language === defaultLanguage || approved.includes(language));
}

/** the languages this build serves, in the order they are listed */
export const publishedLanguages = selectPublished(approvedLanguages, showUnapproved);

/** false for a language that is only served as a draft, which search engines must not list */
export const isApproved = (language: SiteLanguage) => approvedLanguages.includes(language);
