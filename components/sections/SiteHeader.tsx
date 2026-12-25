import Link from "next/link";

import { HeaderFrame } from "@/components/HeaderFrame";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { MobileMenu } from "@/components/MobileMenu";
import { Logo } from "@/components/ui/Logo";
import type { HeaderCopy } from "@/content/copy/types";
import type { SiteLanguage } from "@/content/languages";
import { mainNavigationKeys, navigationHrefs, type NavItem, type NavKey } from "@/content/navigation";
import { addressIn } from "@/lib/address";
import { publishedLanguages } from "@/lib/languages";

type SiteHeaderProps = { copy: HeaderCopy; language: SiteLanguage };

export function SiteHeader({ copy, language }: SiteHeaderProps) {
  const toItem = (key: NavKey): NavItem => ({
    href: addressIn(language, navigationHrefs[key]),
    label: copy.links[key],
  });
  const mainItems = mainNavigationKeys.map(toItem);
  const primaryAction = toItem("contact");
  return (
    <HeaderFrame>
      <div className="container-page flex h-[var(--nav-h)] items-center gap-5 max-xs:gap-2 md:gap-10">
        <Link
          href={addressIn(language, "/#top")}
          className="group inline-flex min-h-11 items-center no-underline"
          aria-label={copy.home}
        >
          <Logo />
        </Link>
        <nav aria-label={copy.navigation} className="ml-auto hidden gap-8 lg:flex">
          {mainItems.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href={primaryAction.href} className="ml-auto text-link text-[0.9375rem] max-2xs:hidden lg:ml-4">
          {primaryAction.label}
        </Link>
        <LanguageSwitcher label={copy.languages} language={language} languages={publishedLanguages} />
        <MobileMenu
          copy={copy.menu}
          navigationLabel={copy.navigation}
          items={[...mainItems, primaryAction]}
          languageLabel={copy.languages}
          language={language}
          languages={publishedLanguages}
        />
      </div>
    </HeaderFrame>
  );
}
