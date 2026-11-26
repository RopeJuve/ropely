import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/content/services";

/* An index, not a card grid */
export function Services() {
  return (
    <section id="services" className="py-[clamp(80px,10vw,144px)]" aria-labelledby="services-title">
      <div className="container-page">
        <SectionHeading id="services-title" title="One studio for the whole build.">
          Start with one, or combine them. A shop needs a site people trust, and a busy site often needs a tool behind
          it.
        </SectionHeading>
        <ul>
          {services.map((service) => (
            <li
              key={service.name}
              className="grid gap-2 border-t border-rule-light pt-7 pb-8 last:border-b lg:grid-cols-12 lg:items-baseline lg:gap-x-6 lg:py-9"
            >
              <h3 className="text-[clamp(1.625rem,1.2rem+1.3vw,2.25rem)] leading-[1.15] tracking-[-0.025em] lg:col-span-4">
                {service.name}
              </h3>
              <p className="max-w-[28ch] font-display text-[1.1875rem]/[1.4] font-semibold tracking-[-0.01em] lg:col-span-4">
                {service.outcome}
              </p>
              <p className="max-w-[44ch] text-slate lg:col-start-9 lg:col-end-[-1]">{service.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
