"use client";

import { useEffect, useId, useRef, useState } from "react";

import { LanguageList } from "@/components/LanguageList";
import type { SiteLanguage } from "@/content/languages";
import { useSection } from "@/hooks/useSection";
import { cx } from "@/lib/cx";

type LanguageSwitcherProps = {
  /** what the control is for, as assistive technology names it */
  label: string;
  /** the language of this page */
  language: SiteLanguage;
  /** the languages to list */
  languages: readonly SiteLanguage[];
};

/** the desktop header's language control: the current code, which opens the list of languages */
export function LanguageSwitcher({ label, language, languages }: LanguageSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { section, readSection } = useSection();
  const switcherRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();

  const handleToggle = () => {
    readSection();
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    if (!isOpen) return;
    // on the document, because Safari doesn't focus a button that is clicked
    const handleElsewhere = ({ target }: Event) => {
      if (target instanceof Node && !switcherRef.current?.contains(target)) setIsOpen(false);
    };
    const handleKeyDown = ({ key }: KeyboardEvent) => {
      if (key !== "Escape") return;
      setIsOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("pointerdown", handleElsewhere);
    document.addEventListener("focusin", handleElsewhere);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handleElsewhere);
      document.removeEventListener("focusin", handleElsewhere);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <nav ref={switcherRef} aria-label={label} className="relative hidden lg:block">
      <button
        ref={buttonRef}
        type="button"
        className="-mr-3 inline-flex min-h-11 min-w-11 items-center gap-1.5 px-3 text-[0.9375rem] font-medium"
        aria-expanded={isOpen}
        aria-controls={listId}
        onClick={handleToggle}
      >
        <span className="sr-only">{label}</span> {language.toUpperCase()}
        <svg
          viewBox="0 0 10 6"
          className={cx("w-2.5 transition-transform motion-reduce:transition-none", isOpen && "rotate-180")}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="m1 1 4 4 4-4" />
        </svg>
      </button>
      <div
        id={listId}
        hidden={!isOpen}
        className="absolute top-full right-0 mt-1 min-w-40 rounded-sm border border-rule-light bg-off-white"
      >
        <LanguageList
          current={language}
          languages={languages}
          section={section}
          layout="panel"
          onPick={() => setIsOpen(false)}
        />
      </div>
    </nav>
  );
}
