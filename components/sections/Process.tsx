import { SectionHeading } from "@/components/ui/SectionHeading";
import { principles, processSteps } from "@/content/process";
import { cssVars } from "@/lib/cssVars";
import { cx } from "@/lib/cx";

/* One connected strand */
export function Process() {
  return (
    <section
      id="process"
      className="pt-[clamp(5rem,9vw,8rem)] pb-[clamp(6rem,11vw,10rem)]"
      aria-labelledby="process-title"
    >
      <div className="container-page">
        <SectionHeading id="process-title" title="One team, from first conversation to launch.">
          Strategy, design and engineering stay in one room, so nothing gets lost between people who never talk to each
          other.
        </SectionHeading>
        <ol
          className={cx(
            "relative grid strand gap-10 pl-10 before:absolute before:top-2 before:bottom-2 before:left-1.75 before:w-0.5 before:bg-charcoal",
            "lg:grid-cols-4 lg:gap-6 lg:pt-12 lg:pl-0 lg:[--draw-x:0] lg:[--draw-y:1] lg:before:inset-x-0 lg:before:top-1.75 lg:before:bottom-auto lg:before:h-0.5 lg:before:w-auto",
          )}
        >
          {processSteps.map((step, i) => (
            <li key={step.name} className="group relative" style={cssVars({ "--i": i })}>
              <span
                className="absolute top-1 -left-10 size-4 knot rounded-full border-2 border-charcoal bg-off-white group-last:bg-charcoal lg:-top-12 lg:left-0 lg:[animation-range:cover_calc(20%+var(--i)*10%)_cover_calc(23%+var(--i)*10%)] lg:[animation-timeline:--strand]"
                aria-hidden="true"
              />
              <h3 className="mb-2.5 text-2xl/[1.25] tracking-[-0.02em]">{step.name}</h3>
              <p className="max-w-[34ch] text-graphite">{step.body}</p>
            </li>
          ))}
        </ol>
        <dl className="mt-[clamp(4rem,8vw,6.5rem)] grid gap-6 border-t border-rule-light pt-6 lg:grid-cols-3 [&_dd]:max-w-[36ch] [&_dd]:text-slate [&_dt]:mb-1 [&_dt]:font-semibold">
          {principles.map((principle) => (
            <div key={principle.term}>
              <dt>{principle.term}</dt>
              <dd>{principle.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
