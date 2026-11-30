import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { enquiryPaths } from "@/content/enquiry";
import { careInclusions, customExamples, websiteInclusions, websitePackages } from "@/content/pricing";
import { cx } from "@/lib/cx";

const row = "grid gap-3 border-t border-rule-light pt-7 pb-8 lg:grid-cols-12 lg:items-baseline lg:gap-x-6 lg:py-9";
const rowTitle = "text-[clamp(1.625rem,1.2rem+1.3vw,2.25rem)] leading-[1.15] tracking-[-0.025em] lg:col-span-4";
const price = "font-display text-[clamp(1.75rem,1.35rem+1.2vw,2.5rem)] leading-none font-semibold tracking-[-0.03em]";
const from = "mr-2 font-sans text-base font-medium tracking-normal text-slate";
const list = "grid max-w-[44ch] gap-1.5 text-slate lg:col-start-9 lg:col-end-[-1]";
const note = "max-w-[60ch] text-[0.9375rem] text-slate";

/* Prices as an index, like the services: hairline rows, no cards */
export function Pricing() {
  return (
    <section id="pricing" className="pt-[clamp(5rem,9vw,8rem)] pb-section" aria-labelledby="pricing-title">
      <div className="container-page">
        <SectionHeading id="pricing-title" title="Clear starting prices for websites. Tailored proposals for software.">
          Introductory prices for standard website projects. Every project gets a defined scope and a written proposal
          before work starts.
        </SectionHeading>

        <h3 className="sr-only">Websites and landing pages</h3>
        <p className="mb-6 max-w-[60ch] text-lg/[1.55]">
          <span className="font-semibold">Every website includes</span> {websiteInclusions.join(", ")}.
        </p>
        <ul>
          {websitePackages.map((item) => (
            <li key={item.name} className={cx(row, "last:border-b")}>
              <h4 className={cx(rowTitle, "font-display font-bold")}>{item.name}</h4>
              <p className={cx(price, "lg:col-span-4")}>
                <span className={from}>From</span>
                {item.price}
              </p>
              <ul className={cx(list, "list-none")}>
                {item.includes.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-x-6">
          <div className="grid gap-2 lg:col-span-7">
            <p className={note}>
              Final pricing depends on project scope, content and required functionality. Hosting, domain renewals and
              ongoing care are quoted separately unless explicitly included.
            </p>
            <p className={note}>Prices are final. As a small business under §19 UStG, Ropely does not charge VAT.</p>
          </div>
          <a href={enquiryPaths.website.hash} className="btn justify-self-start lg:col-start-9 lg:col-end-[-1]">
            Request a website quote
            <ArrowIcon />
          </a>
        </div>

        <div className="mt-[clamp(4rem,8vw,6.5rem)] grid gap-8 border-t border-charcoal pt-8 lg:grid-cols-12 lg:gap-x-6">
          <div className="lg:col-span-7">
            <h3 className="max-w-[18ch] text-[clamp(1.625rem,1.2rem+1.3vw,2.25rem)] leading-[1.15] tracking-[-0.025em]">
              Custom software &amp; digital solutions
            </h3>
            <p className={cx(price, "mt-4")}>Tailored proposal</p>
            <p className="mt-6 max-w-[46ch] text-lg/[1.55]">
              Have a specific process, product idea or business challenge? We plan and build tailored digital solutions
              around your requirements.
            </p>
            <p className="mt-4 max-w-[46ch] text-slate">
              Every software project is different. After understanding your goals, requirements and scope, Ropely
              provides a tailored proposal and transparent project estimate. Online shops and restaurant ordering are
              quoted per project too.
            </p>
            <a href={enquiryPaths.software.hash} className="mt-8 btn">
              Discuss your project
              <ArrowIcon />
            </a>
          </div>
          <ul aria-label="Examples" className="lg:col-start-9 lg:col-end-[-1]">
            {customExamples.map((example) => (
              <li
                key={example}
                className="border-t border-rule-light py-3.5 font-display text-[1.1875rem]/[1.4] font-semibold tracking-[-0.01em] first:border-t-0 first:pt-0 lg:first:pt-1"
              >
                {example}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-[clamp(4rem,8vw,6.5rem)] grid gap-4 border-t border-rule-light pt-8 lg:grid-cols-12 lg:gap-x-6">
          <h3 className={rowTitle}>
            Website care <span className="block text-lg font-semibold tracking-normal text-slate">Optional</span>
          </h3>
          <p className="max-w-[34ch] text-lg/[1.55] lg:col-span-4">
            Keep your website secure, updated and working smoothly with ongoing technical care. Quoted separately to
            match your site.
          </p>
          <div className="grid gap-3 lg:col-start-9 lg:col-end-[-1]">
            <p className="text-slate">Depending on the plan: {careInclusions.join(", ").toLowerCase()}.</p>
            <p className={note}>Domain renewals, paid tools and exceptional usage may be billed separately.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
