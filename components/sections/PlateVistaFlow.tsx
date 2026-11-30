import { ScreenCapture } from "@/components/ui/ScreenCapture";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { plateVistaFlow } from "@/content/plateVista";
import type { Screenshot } from "@/content/products";
import { cx } from "@/lib/cx";

const isPhone = (shot: Screenshot) => shot.height > shot.width;

/* One order, followed along one strand: each step is a knot, with the real screen beside it */
export function PlateVistaFlow() {
  return (
    <section
      id="how-it-works"
      className="border-t border-rule-light pt-[clamp(5rem,9vw,8rem)] pb-section"
      aria-labelledby="flow-title"
    >
      <div className="container-page">
        <SectionHeading id="flow-title" title={<>One order, from the table to the kitchen and&nbsp;back.</>}>
          Follow a single order through Plate Vista. Owner, guest and staff each see the same order, with the same
          status, at the same moment.
        </SectionHeading>
        <ol className="relative grid gap-[clamp(4rem,8vw,7rem)] pl-10 before:absolute before:top-2 before:bottom-2 before:left-1.75 before:w-0.5 before:bg-charcoal">
          {plateVistaFlow.map((step, index) => {
            const phones = step.shots.filter(isPhone).length;
            const desktops = step.shots.length - phones;
            return (
              <li key={step.title} className="group relative lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-6">
                {/* the knot sits level with the step's first line */}
                <span
                  className="absolute top-1 -left-10 size-4 rounded-full border-2 border-charcoal bg-off-white group-last:bg-charcoal"
                  aria-hidden="true"
                />
                <div className="lg:col-span-4">
                  <p className="mb-2 font-semibold text-slate">
                    {index + 1} · {step.who}
                  </p>
                  <h3 className="mb-2.5 text-2xl/[1.25] tracking-[-0.02em]">{step.title}</h3>
                  <p className="max-w-[38ch] text-graphite">{step.body}</p>
                </div>
                {/* a desktop screen with its phone version sits 3:1; two desktop screens share the row */}
                <div
                  className={cx(
                    "mt-8 grid min-w-0 grid-cols-1 items-start gap-4 lg:col-span-8 lg:mt-0",
                    desktops === 1 && phones === 1 && "md:grid-cols-[minmax(0,3fr)_minmax(0,1fr)]",
                    desktops === 2 && "md:grid-cols-2",
                  )}
                >
                  {step.shots.map((shot) => (
                    <ScreenCapture
                      key={shot.src}
                      {...shot}
                      className={cx(isPhone(shot) && "max-w-70")}
                      sizes={
                        isPhone(shot)
                          ? "17.5rem"
                          : desktops === 2
                            ? "(min-width: 77.5rem) 25rem, (min-width: 45rem) 50vw, 100vw"
                            : "(min-width: 77.5rem) 51rem, (min-width: 56.25rem) 66vw, 100vw"
                      }
                    />
                  ))}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
