"use client";

import Link from "next/link";
import { useId, useRef } from "react";

import { LanguageList } from "@/components/LanguageList";
import { Monogram } from "@/components/ui/Monogram";
import type { MenuCopy } from "@/content/copy/types";
import type { SiteLanguage } from "@/content/languages";
import type { NavItem } from "@/content/navigation";
import { useSection } from "@/hooks/useSection";
import { cssVars } from "@/lib/cssVars";

type MobileMenuProps = {
  copy: MenuCopy;
  /** the accessible name of the list of links */
  navigationLabel: string;
  items: readonly NavItem[];
  /** the accessible name of the list of languages */
  languageLabel: string;
  /** the language of this page */
  language: SiteLanguage;
  /** the languages to list */
  languages: readonly SiteLanguage[];
};

/** the sections as a full-screen menu below lg; a native dialog, so focus, Escape and the page behind are handled */
export function MobileMenu({ copy, navigationLabel, items, languageLabel, language, languages }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const { section, readSection } = useSection();
  const handleOpen = () => {
    readSection();
    dialogRef.current?.showModal();
  };
  const handleClose = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        className="-mr-3 inline-flex min-h-11 items-center px-3 text-[0.9375rem] font-semibold max-2xs:ml-auto lg:hidden"
        aria-haspopup="dialog"
        onClick={handleOpen}
      >
        {copy.title}
      </button>
      <dialog
        ref={dialogRef}
        className="dark m-0 h-dvh max-h-none w-full max-w-none overflow-x-clip overflow-y-auto bg-charcoal text-off-white backdrop:bg-charcoal"
        aria-labelledby={titleId}
      >
        <div className="relative container-page flex min-h-full flex-col pb-60">
          <div className="flex h-[var(--nav-h)] items-center justify-between">
            <h2 id={titleId} className="text-lg tracking-[-0.02em]">
              {copy.title}
            </h2>
            <button
              type="button"
              className="-mr-3 inline-flex min-h-11 items-center px-3 text-[0.9375rem] font-semibold"
              onClick={handleClose}
            >
              {copy.close}
            </button>
          </div>
          <nav aria-label={navigationLabel} className="relative z-1 mt-6">
            <ul>
              {items.map((item, i) => (
                <li
                  key={item.href}
                  className="animate-step-in border-t border-rule-dark [animation-delay:calc(var(--i)*50ms)] motion-reduce:animate-none"
                  style={cssVars({ "--i": i })}
                >
                  <Link
                    href={item.href}
                    className="flex min-h-16 items-center font-display text-[1.875rem] leading-none font-bold tracking-[-0.03em] no-underline"
                    onClick={handleClose}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label={languageLabel} className="relative z-1 mt-6">
            <LanguageList
              current={language}
              languages={languages}
              section={section}
              layout="row"
              onPick={handleClose}
            />
          </nav>
          <Monogram className="absolute -right-24 -bottom-16 h-72 w-auto" />
        </div>
      </dialog>
    </>
  );
}
