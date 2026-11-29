import Link from "next/link";

import { Logo } from "@/components/ui/Logo";
import { mainNavigation, primaryAction } from "@/content/navigation";
import { cx } from "@/lib/cx";

const navLink = "inline-flex min-h-11 items-center text-[0.9375rem] font-medium transition-colors";

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-10 container-page flex h-[var(--nav-h)] items-center gap-10">
      <Link href="/#top" className="inline-flex min-h-11 items-center no-underline" aria-label="Ropely, home">
        <Logo />
      </Link>
      <nav aria-label="Main" className="ml-auto hidden gap-8 lg:flex">
        {mainNavigation.map((item) => (
          <Link key={item.href} href={item.href} className={cx(navLink, "no-underline hover:text-deep-violet")}>
            {item.label}
          </Link>
        ))}
      </nav>
      <Link
        href={primaryAction.href}
        className={cx(
          navLink,
          "ml-auto font-semibold underline decoration-2 underline-offset-[0.375rem] hover:decoration-violet lg:ml-4",
        )}
      >
        {primaryAction.label}
      </Link>
    </header>
  );
}
