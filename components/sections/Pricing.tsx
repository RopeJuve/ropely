import { PricingSoftware } from "@/components/sections/PricingSoftware";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SiteCopy } from "@/content/copy/types";
import { enquiryPaths } from "@/content/enquiry";
import type { SiteLanguage } from "@/content/languages";
import { recommendedPackage, websitePackageKeys, type WebsitePackageKey } from "@/content/pricing";
import { cx } from "@/lib/cx";
import { fill } from "@/lib/fill";
import { formatWebsitePrices } from "@/lib/price";

/* the recommended package is the darkest and, from lg, stands higher than its neighbours */
const cards: Record<WebsitePackageKey, { build: string; quiet: string; button: string; care: string }> = {
  landing: {
    build: "bg-rule-light pt-16",
    quiet: "text-graphite",
    button: "border border-charcoal bg-none text-charcoal hover:bg-charcoal hover:text-off-white",
    care: "border-rule-light",
  },
  business: {
    build: "dark bg-charcoal pt-14 text-off-white lg:-mt-16 lg:pt-16",
    quiet: "text-mist",
    button: "",
    care: "border-charcoal",
  },
  businessPlus: {
    build: "dark bg-graphite pt-16 text-off-white",
    quiet: "text-mist",
    button: "border border-mist bg-none text-off-white hover:bg-off-white hover:text-charcoal",
    care: "border-rule-light",
  },
};

/* each line starts with a short strand, so a line that wraps still reads as one entry */
const line = "relative pl-6 before:absolute before:top-[0.7em] before:left-0 before:h-0.5 before:w-3 before:bg-current";
const detailTitle = "font-display text-[1.1875rem]/[1.4] font-semibold tracking-[-0.01em]";

type PricingProps = { copy: SiteCopy["home"]["pricing"]; language: SiteLanguage };

/* Each package is a filled card, paid once; its optional care is a separate, unfilled panel below it */
export function Pricing({ copy, language }: PricingProps) {
  const { websites, software } = copy;
  const { care, everyWebsite, optionalCare, ownership } = websites;
  const prices = formatWebsitePrices(language);
  return (
    <section id="pricing" className="pt-[clamp(5rem,9vw,8rem)] pb-section" aria-labelledby="pricing-title">
      <div className="container-page">
        <SectionHeading id="pricing-title" title={copy.title}>
          {copy.intro}
        </SectionHeading>

        <h3 className="sr-only">{websites.title}</h3>
        <ul className="grid gap-x-4 gap-y-12 lg:grid-cols-3 lg:grid-rows-[auto_auto] lg:gap-y-3 lg:pt-16 xl:gap-x-6">
          {websitePackageKeys.map((key) => (
            <li
              key={key}
              className="grid gap-y-3 transition-transform duration-300 motion-reduce:transition-none lg:row-span-2 lg:grid-rows-subgrid lg:hover:-translate-y-1 motion-reduce:lg:hover:translate-y-0"
            >
              <div
                className={cx(
                  "flex flex-col px-6 pb-8 [--cut:3.5rem] md:px-10 lg:px-6 xl:px-9",
                  "[clip-path:polygon(calc(var(--cut)*1.109)_0,100%_0,100%_100%,0_100%,0_var(--cut))]",
                  cards[key].build,
                )}
              >
                {key === recommendedPackage && (
                  <p className="mb-6 self-start rounded-sm bg-lavender px-3 py-1.5 text-[0.9375rem]/[1.25] font-semibold text-charcoal lg:mb-0 lg:h-8 lg:whitespace-nowrap">
                    {websites.popular}
                  </p>
                )}
                <h4
                  id={`package-${key}`}
                  className={cx(
                    "font-display text-2xl/[1.25] font-bold tracking-[-0.02em] lg:min-h-15",
                    key === recommendedPackage && "lg:mt-8",
                  )}
                >
                  {websites.packages[key].name}
                </h4>
                <p className="mt-6 lg:mt-4">
                  <span className={cards[key].quiet}>{websites.from}</span>
                  <span className="mt-1 block font-display text-[clamp(3.5rem,1.2rem+4vw,4.75rem)] leading-none font-bold tracking-[-0.05em] whitespace-nowrap tabular-nums">
                    {prices[key].build}
                  </span>
                  <span className={cx("mt-2 block", cards[key].quiet)}>{websites.build}</span>
                </p>
                <ul className="mt-8 mb-10 grid content-start gap-2.5">
                  {websites.packages[key].includes.map((text) => (
                    <li key={text} className={line}>
                      {text}
                    </li>
                  ))}
                </ul>
                <a
                  href={enquiryPaths.website.hash}
                  aria-describedby={`package-${key}`}
                  className={cx("mt-auto btn justify-center px-4", cards[key].button)}
                >
                  {websites.action}
                  <ArrowIcon />
                </a>
              </div>

              <div className={cx("border px-6 py-8 md:px-10 lg:px-6 xl:px-9", cards[key].care)}>
                <h5 className="font-semibold">{care.title}</h5>
                <p className="mt-2 font-display text-[1.75rem]/[1.15] font-bold tracking-[-0.03em] tabular-nums">
                  {fill(care.monthly, { price: prices[key].careMonthly })}
                </p>
                <p className="mt-2 text-slate">{care.terms}</p>
                <ul className="mt-6 grid gap-2.5">
                  {websites.packages[key].care.map((text) => (
                    <li key={text} className={line}>
                      {text}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-[clamp(3.5rem,6vw,5rem)] grid gap-10 lg:grid-cols-3 lg:gap-x-4 xl:gap-x-6">
          <div className="border-t border-charcoal pt-6">
            <h4 className={detailTitle}>{everyWebsite.title}</h4>
            <ul className="mt-4 grid gap-2.5">
              {everyWebsite.includes.map((text) => (
                <li key={text} className={line}>
                  {text}
                </li>
              ))}
            </ul>
          </div>
          {[optionalCare, ownership].map(({ title, body }) => (
            <div key={title} className="border-t border-charcoal pt-6">
              <h4 className={detailTitle}>{title}</h4>
              <p className="mt-4 max-w-[52ch]">{body}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid max-w-[72ch] gap-2 text-[0.9375rem] text-slate">
          {websites.notes.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>

        <div className="mt-[clamp(4rem,8vw,6.5rem)]">
          <PricingSoftware copy={software} />
        </div>
      </div>
    </section>
  );
}
