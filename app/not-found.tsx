import type { Metadata } from "next";
import Link from "next/link";

import { SiteFooter } from "@/components/sections/SiteFooter";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { Monogram } from "@/components/ui/Monogram";
import { cx } from "@/lib/cx";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Page not found | ${site.name}`,
  description: "This address doesn't lead to a page on the Ropely site. Go back to the home page or see our products.",
};

/* The 404: the hero's composition, with the ways back */
export default function NotFound() {
  return (
    <div className="overflow-x-clip">
      <a
        className="absolute -top-25 left-[var(--gutter)] z-100 rounded-sm bg-charcoal px-4 py-3 font-semibold text-off-white focus:top-3"
        href="#main"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <section
          className="relative z-1 flex min-h-[var(--hero-h)] flex-col pt-[var(--nav-h)] hero-geometry"
          aria-labelledby="not-found-title"
        >
          <Monogram
            animated
            className={cx(
              "absolute top-[calc(var(--nav-h)+1rem)] -right-20 z-0 h-90 w-auto",
              "max-xs:-right-14 max-xs:h-63 md:-right-18 md:h-108",
              "desk:top-auto desk:right-[-3vw] desk:bottom-8 desk:h-[var(--r-h)]",
            )}
          />
          <div className="relative z-1 container-page flex flex-1 flex-col justify-center pt-85 pb-16 max-xs:pt-60 md:pt-105 desk:pt-0">
            <h1
              id="not-found-title"
              className="max-w-[13ch] text-[clamp(2.5rem,min(0.5rem+5.6vw,10.5svh),5.75rem)] leading-[1.03] tracking-[-0.035em]"
            >
              This page isn&rsquo;t connected to&nbsp;anything.
            </h1>
            <div className="desk:max-w-[var(--copy-w)]">
              <p className="mt-6 max-w-[34em] text-[clamp(1.0625rem,0.95rem+0.35vw,1.25rem)] leading-[1.55] text-graphite">
                The address may have changed, or it has a typo. These two lead somewhere.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Link href="/" className="btn">
                  Go to the home page
                  <ArrowIcon />
                </Link>
                <Link href="/products/plate-vista" className="text-link">
                  See Plate Vista
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
