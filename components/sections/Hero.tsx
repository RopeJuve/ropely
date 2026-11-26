import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { Monogram } from "@/components/ui/Monogram";
import { heroOutcomes } from "@/content/hero";
import { cx } from "@/lib/cx";

/* The R is the architecture. From the desk breakpoint it fills the hero's height and bleeds off the right edge. */
export function Hero() {
  return (
    <section
      id="top"
      className="relative z-1 flex min-h-[var(--hero-h)] flex-col pt-[var(--nav-h)] hero-geometry"
      aria-labelledby="hero-title"
    >
      <Monogram
        animated
        className={cx(
          "absolute top-[calc(var(--nav-h)+1rem)] -right-[150px] z-0 h-[470px] w-auto",
          "max-[359px]:-right-[110px] max-[359px]:h-[340px] md:-right-[170px] md:h-[560px]",
          "desk:top-auto desk:right-[-3vw] desk:bottom-8 desk:h-[var(--r-h)]",
        )}
      />
      <div
        className={cx(
          "relative z-1 container-page flex flex-1 flex-col justify-between gap-12 pt-[340px] pb-10",
          "max-[359px]:pt-[240px] md:pt-[420px] desk:pt-0 desk:pb-8",
        )}
      >
        <div className="desk:flex desk:flex-1 desk:flex-col desk:justify-center">
          {/* sized by width and height, so wide-but-short laptop screens keep everything in view */}
          <h1
            id="hero-title"
            className="max-w-[13ch] text-[clamp(2.5rem,min(0.5rem+5.6vw,10.5svh),5.75rem)] leading-[1.03] tracking-[-0.035em]"
          >
            Websites, shops and the software behind&nbsp;them.
          </h1>
          <div className="desk:max-w-[var(--copy-w)]">
            <p className="mt-6 max-w-[34em] text-[clamp(1.0625rem,0.95rem+0.35vw,1.25rem)] leading-[1.55] text-graphite">
              Ropely is a digital studio in Wiesbaden. We design and build the tools that bring you more customers and
              take manual work off your desk, with one team from first conversation to launch.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a href="#contact" className="btn">
                Tell us about your project
                <ArrowIcon />
              </a>
              <a href="#services" className="text-link">
                See what we build
              </a>
            </div>
          </div>
        </div>
        <ul
          aria-label="What changes for you"
          className={cx(
            "grid grid-cols-[repeat(3,auto)] justify-start gap-x-4 gap-y-2 border-t border-charcoal pt-4",
            "font-display text-[0.9375rem]/[1.3] font-semibold tracking-[-0.01em] whitespace-nowrap",
            "max-[389px]:grid-cols-1 desk:max-w-[min(var(--copy-w),560px)] desk:justify-between desk:text-base",
          )}
        >
          {heroOutcomes.map((outcome) => (
            <li key={outcome}>{outcome}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
