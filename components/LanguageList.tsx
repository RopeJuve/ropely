"use client";

import { usePathname } from "next/navigation";

import { languageNames, languageTags, type SiteLanguage } from "@/content/languages";
import { addressIn, pathOf } from "@/lib/address";
import { cx } from "@/lib/cx";

const lists = {
  /** the header's panel: one language per line, on the page's own ground */
  panel: { list: "divide-y divide-rule", link: "px-5 text-[0.9375rem]" },
  /** the phone menu: side by side, on dark */
  row: { list: "flex flex-wrap gap-x-5", link: "min-w-11 text-base" },
};

type LanguageListProps = {
  /** the language of this page */
  current: SiteLanguage;
  /** the languages to list */
  languages: readonly SiteLanguage[];
  /** the section to keep, such as "#contact", or "" */
  section: string;
  layout: keyof typeof lists;
  onPick: () => void;
};

/**
 * This page in every published language. The links are plain ones, not next/link: another language is another document,
 * with its own language, fonts and 404, so the browser loads it whole.
 */
export function LanguageList({ current, languages, section, layout, onPick }: LanguageListProps) {
  const path = pathOf(usePathname());
  const { list, link } = lists[layout];

  return (
    <ul className={list}>
      {languages.map((language) => (
        <li key={language}>
          <a
            href={addressIn(language, `${path}${section}`)}
            hrefLang={languageTags[language]}
            lang={languageTags[language]}
            aria-current={language === current || undefined}
            className={cx(
              "flex min-h-11 items-center decoration-2 underline-offset-[0.375em] hover:underline",
              language === current ? "font-semibold underline" : "font-medium no-underline",
              link,
            )}
            onClick={onPick}
          >
            {languageNames[language]}
          </a>
        </li>
      ))}
    </ul>
  );
}
