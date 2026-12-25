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
        <ol className="relative grid strand gap-[clamp(5rem,10vw,9rem)] pl-10 [--from:cover_8%] [--to:cover_92%] before:absolute before:top-2 before:bottom-2 before:left-1.75 before:w-0.5 before:bg-charcoal">
          {plateVistaFlow.map((step, index) => {
            const phones = step.shots.filter(isPhone).length;
            const desktops = step.shots.length - phones;
            return (
              <li key={step.title} className="group relative lg:grid lg:grid-cols-12 lg:gap-x-6">
                {/* the knot sits level with the step's first line */}
                <span
                  className="absolute top-1 -left-10 size-4 knot rounded-full border-2 border-charcoal bg-charcoal"
                  aria-hidden="true"
                />
                {/* the words stay beside their screen while it scrolls past */}
                <div className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)] lg:col-span-4 lg:self-start">
                  <p className="mb-2 font-semibold text-slate">
                    {index + 1} · {step.who}
                  </p>
                  <h3 className="mb-2.5 text-2xl/[1.25] tracking-[-0.02em]">{step.title}</h3>
                  <p className="max-w-[38ch] text-graphite">{step.body}</p>
                </div>
                {/* a desktop screen with its phone version sits 3:1; two parts of a screen share the row 3:2;
                    a phone alone gets a close-up beside it */}
                <div
                  className={cx(
                    "mt-8 grid min-w-0 grid-cols-1 items-start gap-4 lg:col-span-8 lg:mt-0",
                    desktops === 1 && phones === 1 && "md:grid-cols-[minmax(0,3fr)_minmax(0,1fr)]",
                    desktops === 2 && "md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]",
                    step.detail && "md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-x-10",
                  )}
                >
                  {step.shots.map((shot) => (
                    <div key={shot.src} className={cx("uncover", (step.detail || isPhone(shot)) && "max-w-90")}>
                      <ScreenCapture
                        {...shot}
                        sizes={
                          step.detail || isPhone(shot)
                            ? "22.5rem"
                            : "(min-width: 77.5rem) 51rem, (min-width: 56.25rem) 66vw, 100vw"
                        }
                      />
                    </div>
                  ))}
                  {step.detail && (
                    <div className="hidden join-in self-end join-from-below md:block">
                      <ScreenCapture {...step.detail} sizes="(min-width: 77.5rem) 27rem, 40vw" />
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
