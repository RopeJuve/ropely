import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";

import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { ScreenCapture } from "@/components/ui/ScreenCapture";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Workflow } from "@/components/Workflow";
import { products } from "@/content/products";

/* Positioning: software, demonstrated, then the products we run ourselves */
export function Software() {
  return (
    <section
      id="software"
      className="dark seam bg-charcoal pb-section text-off-white seam-left"
      aria-labelledby="software-title"
    >
      <div className="container-page">
        <SectionHeading id="software-title" title={<>Some problems need more than a&nbsp;website.</>} tone="dark">
          Plenty of studios can make you a good-looking site. We also build the tools behind it: ordering, booking,
          quoting and reporting, shaped around how your team already works. Switch between the two versions below to see
          the difference.
        </SectionHeading>
        <Workflow />

        <div
          id="products"
          className="mt-[clamp(5rem,10vw,8rem)] border-t border-rule-dark pt-[clamp(3rem,6vw,4.5rem)] lg:grid lg:grid-cols-12 lg:items-end lg:gap-x-6"
        >
          <h3
            id="products-title"
            className="text-[clamp(1.625rem,1.2rem+1.3vw,2.25rem)]/[1.15] tracking-[-0.025em] lg:col-span-7"
          >
            Our own products
          </h3>
          <p className="mt-4 max-w-[46ch] text-lg/[1.55] text-mist lg:col-start-8 lg:col-end-[-1] lg:mt-0">
            Some of the software we build, we also run ourselves. It is the same work we do for clients, in daily use.
          </p>
        </div>
        <ul aria-labelledby="products-title" className="mt-10 grid gap-6">
          {products.map((product) => (
            <li
              key={product.href}
              className="group relative grid overflow-clip rounded-md border border-rule-dark transition-colors hover:border-mist lg:grid-cols-12"
            >
              <div className="flex flex-col p-6 md:p-8 lg:col-span-5 lg:p-10">
                <div className="flex items-center gap-3">
                  <Image src={product.logo} width={40} height={40} alt="" className="size-10" unoptimized />
                  <h4 className="font-display text-2xl/[1.25] font-bold tracking-[-0.02em]">{product.name}</h4>
                </div>
                <p className="mt-4 max-w-[36ch] text-mist">{product.pitch}</p>
                {/* the link's ::after covers the whole card, so the card is one target with one accessible name */}
                <Link
                  href={product.href}
                  className="mt-8 text-link gap-3 self-start after:absolute after:inset-0 lg:mt-auto lg:pt-8"
                >
                  See how {product.name} works
                  <ArrowIcon />
                </Link>
              </div>
              <div className="border-t border-rule-dark bg-graphite p-4 md:p-6 lg:col-span-7 lg:border-t-0 lg:border-l">
                {/* pairs with the same capture on the product page, so it grows into place there */}
                <ViewTransition name={`capture-${product.href}`} share="capture" default="none">
                  <ScreenCapture
                    {...product.preview}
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
