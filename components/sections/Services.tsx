import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/content/services";
import { cssVars } from "@/lib/cssVars";

/* Five services on one strand. After each one the strand steps right along the R's diagonal (255 across, 230 down). */
export function Services() {
  return (
    <section id="services" className="py-section" aria-labelledby="services-title">
      <div className="container-page">
        <SectionHeading id="services-title" title="One studio for the whole build.">
          Start with one, or combine them. A shop needs a site people trust, and a busy site often needs a tool behind
          it.
        </SectionHeading>
        <ul className="[--step:0.75rem] md:[--step:2.5rem] lg:[--step:5rem]">
          {services.map((service, i) => (
            <li
              key={service.name}
              className="group relative ml-[calc(var(--i)*var(--step))] pb-[calc(var(--step)*0.902+2rem)] pl-8 last:pb-0 md:pl-12"
              style={cssVars({ "--i": i })}
            >
              {/* from this knot to the next: down beside the words, then the diagonal */}
              <span
                className="absolute top-3.5 -bottom-3.5 left-1.75 w-[calc(var(--step)+0.25rem)] draw-down group-last:hidden"
                aria-hidden="true"
              >
                <span className="absolute top-0 bottom-[calc(var(--step)*0.902-1px)] left-0 w-0.5 bg-charcoal" />
                <svg
                  className="absolute bottom-0 left-px h-[calc(var(--step)*0.902)] w-[var(--step)] overflow-visible"
                  viewBox="0 0 255 230"
                  preserveAspectRatio="none"
                >
                  <path d="M0 0 255 230" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                </svg>
              </span>
              <span
                className="absolute top-1.5 left-0 z-1 size-4 knot rounded-full border-2 border-charcoal bg-off-white md:top-3 lg:top-4"
                aria-hidden="true"
              />
              <div className="grid join-in gap-x-10 gap-y-3 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
                <h3 className="text-[clamp(1.625rem,1rem+2.4vw,3rem)] leading-[1.1] tracking-[-0.03em] lg:col-span-2">
                  {service.name}
                </h3>
                <p className="max-w-[34ch] font-display text-[1.1875rem]/[1.4] font-semibold tracking-[-0.01em]">
                  {service.outcome}
                </p>
                <p className="max-w-[44ch] text-slate">{service.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
