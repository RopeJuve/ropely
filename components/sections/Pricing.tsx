import { PricingSoftware } from "@/components/sections/PricingSoftware";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { Emphasised } from "@/components/ui/Emphasised";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SiteCopy } from "@/content/copy/types";
import { enquiryPaths } from "@/content/enquiry";
import type { SiteLanguage } from "@/content/languages";
import { careTermMonths, websitePackageKeys, type WebsitePackageKey } from "@/content/pricing";
import { cx } from "@/lib/cx";
import { fill } from "@/lib/fill";
import { formatWebsitePrices } from "@/lib/price";

/* each step rises higher and gets darker than the one before */
const steps: Record<WebsitePackageKey, { block: string; quiet: string; rule: string }> = {
  landing: { block: "bg-rule-light lg:mt-48", quiet: "text-ink-soft", rule: "border-ink/25" },
  business: { block: "dark bg-graphite text-off-white lg:mt-24", quiet: "text-mist", rule: "border-rule-input" },
  businessPlus: { block: "dark bg-charcoal text-off-white", quiet: "text-mist", rule: "border-rule-dark" },
};

type PricingProps = { copy: SiteCopy["home"]["pricing"]; language: SiteLanguage };

/* One block cut into three steps at the R's angle: the more a website does, the higher it stands. Light in both themes, so the steps keep their contrast */
export function Pricing({ copy, language }: PricingProps) {
  const { websites, software, care } = copy;
  const prices = formatWebsitePrices(language);
  return (
    <section id="pricing" className="light pt-[clamp(5rem,9vw,8rem)] pb-section" aria-labelledby="pricing-title">
      <div className="container-page">
        <SectionHeading id="pricing-title" title={copy.title}>
          {copy.intro}
        </SectionHeading>

        <h3 className="sr-only">{websites.title}</h3>
        <ul className="grid lg:grid-cols-3">
          {websitePackageKeys.map((key) => (
            <li
              key={key}
              className={cx(
                "flex flex-col px-6 pt-14 pb-10 [--cut:3.5rem] md:px-10 lg:px-8 lg:pt-20 lg:[--cut:6rem] xl:px-10",
                "[clip-path:polygon(calc(var(--cut)*1.109)_0,100%_0,100%_100%,0_100%,0_var(--cut))]",
                steps[key].block,
              )}
            >
              <h4 className="mt-4 font-display text-2xl/[1.25] font-bold tracking-[-0.02em] lg:min-h-15">
                {websites.packages[key].name}
              </h4>
              <p className="mt-6">
                <span className={steps[key].quiet}>{websites.from}</span>
                <span className="mt-1 block font-display text-[clamp(3.5rem,1.2rem+4.6vw,5.25rem)] leading-none font-bold tracking-[-0.05em] whitespace-nowrap tabular-nums">
                  {prices[key].build}
                </span>
                <span className={cx("mt-2 block", steps[key].quiet)}>{websites.build}</span>
              </p>
              <ul className="mt-6 mb-10 grid gap-1.5">
                {websites.packages[key].includes.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <div className={cx("mt-auto border-t pt-6", steps[key].rule)}>
                <p className="font-display text-[1.75rem] leading-none font-bold tracking-[-0.03em] tabular-nums">
                  {fill(websites.monthly, { price: prices[key].careMonthly })}
                </p>
                <p className={cx("mt-2", steps[key].quiet)}>{fill(care.term, { months: careTermMonths })}</p>
                <ul className="mt-4 grid content-start gap-1.5 lg:min-h-42">
                  {websites.packages[key].care.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                <p className={cx("mt-6 text-[0.9375rem]", steps[key].quiet)}>
                  {fill(websites.firstYear, { price: prices[key].firstYear })}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-x-6">
          <div className="grid content-start gap-4 text-lg/[1.55] lg:col-span-6 [&_em]:font-semibold [&_em]:not-italic">
            <p className="max-w-[52ch]">
              <Emphasised text={websites.everyWebsite} />
            </p>
            <p className="max-w-[52ch]">
              <Emphasised text={care.includes} />
            </p>
            <p className="max-w-[52ch]">{fill(care.terms, { months: careTermMonths })}</p>
          </div>
          <div className="lg:col-start-8 lg:col-end-[-1]">
            <a href={enquiryPaths.website.hash} className="btn px-[min(1.75rem,8.4vw)]">
              {websites.action}
              <ArrowIcon />
            </a>
            <div className="mt-6 grid gap-2 text-[0.9375rem] text-quiet">
              {websites.notes.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-[clamp(4rem,8vw,6.5rem)]">
          <PricingSoftware copy={software} />
        </div>
      </div>
    </section>
  );
}
