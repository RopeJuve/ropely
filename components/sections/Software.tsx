import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";

import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { ScreenCapture } from "@/components/ui/ScreenCapture";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Workflow } from "@/components/Workflow";
import type { SiteCopy } from "@/content/copy/types";
import type { SiteLanguage } from "@/content/languages";
import { plateVistaShots, products } from "@/content/products";
import { addressIn } from "@/lib/address";
import { cx } from "@/lib/cx";

/* on the smallest phones a long label wraps, with its underline below the last line */
const wrappingLink = cx(
  "max-xs:-mr-3 max-xs:py-[calc((2.75rem-1lh)/2)] max-xs:whitespace-normal",
  "max-xs:bg-[position:0_calc(100%+0.05em+1px)]",
);

type SoftwareProps = { copy: SiteCopy["home"]["software"]; language: SiteLanguage };

/* Positioning: software, demonstrated, then the products we run ourselves */
export function Software({ copy, language }: SoftwareProps) {
  return (
    <section
      id="software"
      className="dark seam bg-charcoal pb-section text-off-white seam-left"
      aria-labelledby="software-title"
    >
      <div className="container-page">
        <SectionHeading id="software-title" title={copy.title} tone="dark">
          {copy.intro}
        </SectionHeading>
        <Workflow copy={copy.workflow} />

        <div
          id="products"
          className="mt-[clamp(5rem,10vw,8rem)] border-t border-rule-dark pt-[clamp(3rem,6vw,4.5rem)] lg:grid lg:grid-cols-12 lg:items-end lg:gap-x-6"
        >
          <h3
            id="products-title"
            className="text-[clamp(1.625rem,1.2rem+1.3vw,2.25rem)]/[1.15] tracking-[-0.025em] lg:col-span-7"
          >
            {copy.products.title}
          </h3>
          <p className="mt-4 max-w-[46ch] text-lg/[1.55] text-mist lg:col-start-8 lg:col-end-[-1] lg:mt-0">
            {copy.products.intro}
          </p>
        </div>
        <ul aria-labelledby="products-title" className="mt-10 grid gap-6">
          {products.map((product) => (
            <li
              key={product.href}
              className="group relative grid overflow-clip rounded-md border border-rule-dark transition-colors hover:border-mist max-lg:grid-cols-1 lg:grid-cols-12"
            >
              <div className="flex flex-col p-6 md:p-8 lg:col-span-5 lg:p-10">
                <div className="flex items-center gap-3">
                  <Image src={product.logo} width={40} height={40} alt="" className="size-10" unoptimized />
                  <h4 className="font-display text-2xl/[1.25] font-bold tracking-[-0.02em]">{product.name}</h4>
                </div>
                <p className="mt-4 max-w-[36ch] text-mist">{copy.products.items[product.key].pitch}</p>
                {/* the link's ::after covers the whole card, so the card is one target with one accessible name */}
                <Link
                  href={addressIn(language, product.href)}
                  className={cx(
                    "mt-8 text-link gap-3 self-start after:absolute after:inset-0 lg:mt-auto lg:pt-8",
                    wrappingLink,
                  )}
                >
                  {copy.products.items[product.key].action}
                  <ArrowIcon />
                </Link>
              </div>
              <div className="border-t border-rule-dark bg-graphite p-4 md:p-6 lg:col-span-7 lg:border-t-0 lg:border-l">
                {/* pairs with the same capture on the product page, so it grows into place there */}
                <ViewTransition name={`capture-${product.href}`} share="capture" default="none">
                  <ScreenCapture
                    {...plateVistaShots[product.preview]}
                    alt=""
                    tone="dark"
                    className="transition-[scale] duration-500 group-hover:scale-[1.02] motion-reduce:transition-none max-md:aspect-[4/5] max-md:object-cover max-md:object-left-top"
                    sizes="(min-width: 77.5rem) 44rem, (min-width: 56.25rem) 55vw, (min-width: 45rem) 100vw, 200vw"
                  />
                </ViewTransition>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
