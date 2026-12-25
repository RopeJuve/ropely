import type { Metadata } from "next";
import Link from "next/link";

import { layoutLanguage } from "@/app/pageLanguage";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { Monogram } from "@/components/ui/Monogram";
import { siteCopy } from "@/content/copy";
import { plateVista } from "@/content/products";
import { addressIn } from "@/lib/address";
import { cx } from "@/lib/cx";

export async function generateMetadata(): Promise<Metadata> {
  return siteCopy[await layoutLanguage()].notFound.meta;
}

/* The 404: the hero's composition, with the ways back */
export default async function NotFound() {
  const language = await layoutLanguage();
  const copy = siteCopy[language];
  const { notFound } = copy;
  return (
    <div className="overflow-x-clip">
      <a
        className="absolute -top-25 left-[var(--gutter)] z-100 rounded-sm bg-charcoal px-4 py-3 font-semibold text-off-white focus:top-3"
        href="#main"
      >
        {copy.skipLink}
      </a>
      <SiteHeader copy={copy.header} language={language} />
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
              {notFound.title}
            </h1>
            <div className="desk:max-w-[var(--copy-w)]">
              <p className="mt-6 max-w-[34em] text-[clamp(1.0625rem,0.95rem+0.35vw,1.25rem)] leading-[1.55] text-graphite">
                {notFound.intro}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Link href={addressIn(language, "/")} className="btn">
                  {notFound.homeAction}
                  <ArrowIcon />
                </Link>
                <Link href={addressIn(language, plateVista.href)} className="text-link">
                  {notFound.productAction}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter copy={copy.footer} />
    </div>
  );
}
