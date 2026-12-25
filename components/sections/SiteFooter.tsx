import Link from "next/link";

import { Logo } from "@/components/ui/Logo";
import { legalNavigation } from "@/content/navigation";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="dark border-t border-rule-dark bg-charcoal py-10 text-[0.9375rem] text-mist">
      <div className="container-page flex flex-wrap justify-between gap-6">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <Logo size="small" className="text-off-white" />
          <span>{site.tagline}</span>
        </div>
        <div className="flex flex-col gap-2 md:items-end">
          <p className="text-left md:text-right">
            {site.descriptor} · {site.location}
            <br />© {new Date().getFullYear()} {site.name}
          </p>
          <nav aria-label="Legal" className="-my-3 flex gap-6">
            {legalNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-11 items-center underline decoration-1 underline-offset-[0.25em] transition-colors hover:text-off-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
