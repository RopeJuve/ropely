/** the languages the site is published in; see GLOSSARY.md, "Site language" */
export type SiteLanguage = "de" | "en" | "mk" | "sr";

/** the locale named in link previews, where Open Graph expects language and region */
export const shareLocales: Record<SiteLanguage, string> = {
  de: "de_DE",
  en: "en_GB",
  mk: "mk_MK",
  sr: "sr_RS",
};
