/** the languages the site is published in, in the order they are listed; see GLOSSARY.md, "Site language" */
export const siteLanguages = ["de", "en", "mk", "sr"] as const;

export type SiteLanguage = (typeof siteLanguages)[number];

/** served at addresses without a language prefix, and always published (docs/adr/0001) */
export const defaultLanguage = "de" satisfies SiteLanguage;

/**
 * The languages whose translation a fluent person has read and accepted; see GLOSSARY.md, "Approved translation".
 * Approving a language is adding it here, in a change of its own.
 */
export const approvedLanguages: readonly SiteLanguage[] = ["de", "en", "mk", "sr"];

/** how a language is named to browsers and search engines, in `lang` and `hreflang`; Serbian names its script */
export const languageTags = {
  de: "de",
  en: "en",
  mk: "mk",
  sr: "sr-Latn",
} as const satisfies Record<SiteLanguage, string>;

/** the locale named in link previews, where Open Graph expects language and region */
export const shareLocales: Record<SiteLanguage, string> = {
  de: "de_DE",
  en: "en_GB",
  mk: "mk_MK",
  sr: "sr_RS",
};

/** each language's name in that language, which is how the switcher lists it on every page */
export const languageNames: Record<SiteLanguage, string> = {
  de: "Deutsch",
  en: "English",
  mk: "Македонски",
  sr: "Srpski",
};
