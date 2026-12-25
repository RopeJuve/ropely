import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";

import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { ScreenCapture } from "@/components/ui/ScreenCapture";
import { plateVistaRoles } from "@/content/plateVista";
import { plateVistaShots } from "@/content/products";

/* The product's opening: what it is, who it connects, and the board it is built around */
export function PlateVistaIntro() {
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
              <Image
                src="/products/plate-vista/logo.svg"
                width={40}
                height={40}
                alt=""
                className="size-10"
                unoptimized
                preload
              />
              Plate Vista
            </p>
            <h1
              id="intro-title"
              className="mt-8 max-w-[14ch] text-[clamp(2.5rem,0.9rem+4.6vw,4.75rem)] leading-[1.05] tracking-[-0.035em]"
            >
              Restaurant ordering, from the table to the&nbsp;kitchen.
            </h1>
          </div>
          <div className="mt-6 animate-after-capture motion-reduce:animate-none lg:col-start-8 lg:col-end-[-1] lg:mt-0">
            <p className="max-w-[38ch] text-[clamp(1.0625rem,0.95rem+0.35vw,1.25rem)] leading-[1.55] text-graphite">
              Plate Vista is an ordering system we built and run at Ropely. Guests order from their own phone, the order
              lands on the bar and kitchen board, and their bill keeps up with every step.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link href="/#contact" className="btn">
                Ask for a demo
                <ArrowIcon />
              </Link>
              <a href="#how-it-works" className="text-link">
                See how it works
              </a>
            </div>
          </div>
        </div>

        <figure className="mt-[clamp(3rem,6vw,5rem)]">
          {/* phones show the board's first two columns, large enough to read; pairs with the product card on the home page */}
          <ViewTransition name="capture-/products/plate-vista" share="capture" default="none">
            <ScreenCapture
              {...plateVistaShots.boardRail}
              className="max-md:aspect-[4/5] max-md:object-cover max-md:object-left-top"
              sizes="(min-width: 77.5rem) 77.5rem, (min-width: 45rem) 100vw, 200vw"
            />
          </ViewTransition>
          <figcaption className="mt-3 text-[0.9375rem] text-slate">
            The staff order board. All screens on this page come from Plate Vista and show sample data.
          </figcaption>
        </figure>

        <dl className="mt-[clamp(3rem,6vw,4.5rem)] grid join-in gap-6 border-t border-rule-light pt-6 lg:grid-cols-3 [&_dd]:max-w-[36ch] [&_dd]:text-slate [&_dt]:mb-1 [&_dt]:font-semibold">
          {plateVistaRoles.map((role) => (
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
