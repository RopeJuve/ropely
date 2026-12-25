import Link from "next/link";

import { HeaderFrame } from "@/components/HeaderFrame";
import { MobileMenu } from "@/components/MobileMenu";
import { Logo } from "@/components/ui/Logo";
import { mainNavigation, primaryAction } from "@/content/navigation";

export function SiteHeader() {
  return (
    <HeaderFrame>
      <div className="container-page flex h-[var(--nav-h)] items-center gap-5 md:gap-10">
        <Link href="/#top" className="group inline-flex min-h-11 items-center no-underline" aria-label="Ropely, home">
          <Logo />
        </Link>
        <nav aria-label="Main" className="ml-auto hidden gap-8 lg:flex">
          {mainNavigation.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href={primaryAction.href} className="ml-auto text-link text-[0.9375rem] lg:ml-4">
          {primaryAction.label}
        </Link>
        <MobileMenu />
      </div>
    </HeaderFrame>
  );
}
