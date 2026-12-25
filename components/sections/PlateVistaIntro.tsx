import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";

import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { ScreenCapture } from "@/components/ui/ScreenCapture";
import type { SiteCopy } from "@/content/copy/types";
import type { SiteLanguage } from "@/content/languages";
import { navigationHrefs } from "@/content/navigation";
import { plateVista, plateVistaShots } from "@/content/products";
import { addressIn } from "@/lib/address";

type PlateVistaIntroProps = {
  copy: SiteCopy["plateVista"]["intro"];
  screens: SiteCopy["plateVista"]["screens"];
  language: SiteLanguage;
};

/* The product's opening: what it is, who it connects, and the board it is built around */
export function PlateVistaIntro({ copy, screens, language }: PlateVistaIntroProps) {
  return (
    <section
      id="top"
      className="pt-[calc(var(--nav-h)+clamp(2.5rem,6vw,5rem))] pb-[clamp(4rem,8vw,6.5rem)]"
      aria-labelledby="intro-title"
    >
      <div className="container-page">
        <div className="lg:grid lg:grid-cols-12 lg:items-end lg:gap-x-6">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-3 font-display text-2xl/none font-bold tracking-[-0.02em]">
              <Image src={plateVista.logo} width={40} height={40} alt="" className="size-10" unoptimized preload />
              {plateVista.name}
            </p>
            <h1
              id="intro-title"
              className="mt-8 max-w-[14ch] text-[clamp(2.5rem,0.9rem+4.6vw,4.75rem)] leading-[1.05] tracking-[-0.035em]"
            >
              {copy.title}
            </h1>
          </div>
          <div className="mt-6 animate-after-capture motion-reduce:animate-none lg:col-start-8 lg:col-end-[-1] lg:mt-0">
            <p className="max-w-[38ch] text-[clamp(1.0625rem,0.95rem+0.35vw,1.25rem)] leading-[1.55] text-graphite">
              {copy.intro}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link href={addressIn(language, navigationHrefs.contact)} className="btn">
                {copy.primaryAction}
                <ArrowIcon />
              </Link>
              <a href="#how-it-works" className="text-link">
                {copy.secondaryAction}
              </a>
            </div>
          </div>
        </div>

        <figure className="mt-[clamp(3rem,6vw,5rem)]">
          {/* phones show the board's first two columns, large enough to read; pairs with the product card on the home page */}
          <ViewTransition name={`capture-${plateVista.href}`} share="capture" default="none">
            <ScreenCapture
              {...plateVistaShots[plateVista.preview]}
              alt={screens[plateVista.preview]}
              className="max-md:aspect-[4/5] max-md:object-cover max-md:object-left-top"
              sizes="(min-width: 77.5rem) 77.5rem, (min-width: 45rem) 100vw, 200vw"
            />
          </ViewTransition>
          <figcaption className="mt-3 text-[0.9375rem] text-slate">{copy.caption}</figcaption>
        </figure>

        <dl className="mt-[clamp(3rem,6vw,4.5rem)] grid join-in gap-6 border-t border-rule-light pt-6 lg:grid-cols-3 [&_dd]:max-w-[36ch] [&_dd]:text-slate [&_dt]:mb-1 [&_dt]:font-semibold">
          {copy.roles.map((role) => (
            <div key={role.term}>
              <dt>{role.term}</dt>
              <dd>{role.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
