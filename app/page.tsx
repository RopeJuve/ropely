import { cx } from "@/lib/cx";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Monogram } from "@/components/Monogram";
import { Workflow } from "@/components/Workflow";
import { site } from "@/lib/site";

const services = [
  {
    name: "Websites",
    outcome: "Turn more of the right visitors into enquiries.",
    detail: "Company sites and landing pages, written and designed around what your customers ask before they call.",
  },
  {
    name: "Online shops",
    outcome: "Give customers a simple way to buy from you, any time.",
    detail: "Shops that are easy to run day to day: products, payments, shipping and stock in one place.",
  },
  {
    name: "Custom software",
    outcome: "Replace awkward workarounds with tools built around your process.",
    detail: "Internal tools, customer portals and SaaS products, from the first version to the next.",
  },
  {
    name: "Restaurant solutions",
    outcome: "Make direct ordering easier for guests and smoother for teams.",
    detail: "Ordering on your own site, kitchen screens and guest updates, so more orders come to you directly.",
  },
  {
    name: "Automation",
    outcome: "Reduce repetitive admin and manual hand-offs.",
    detail: "Connect the tools you already use so quotes, bookings, invoices and reports stop being copied by hand.",
  },
];

const process = [
  {
    name: "Conversation",
    body: "You tell us what slows the business down and what you want more of. We ask a lot of questions.",
  },
  {
    name: "Plan",
    body: "A clear scope, a realistic timeline and a fixed contact person. You know what you get before we start.",
  },
  {
    name: "Design & build",
    body: "Design and engineering in one team, with working versions you can click through early, not just slides.",
  },
  {
    name: "Launch & grow",
    body: "We launch, check how it performs and keep improving it with you as the business changes.",
  },
];

/* shared type and layout recipes */
const h2 = "max-w-[16ch] text-[clamp(2rem,1.3rem+2.2vw,3.25rem)] leading-[1.1] tracking-[-0.03em]";
const sectionLede = "max-w-[38ch] text-lg/[1.55] text-slate";
const sectionHead =
  "mb-[clamp(48px,6vw,80px)] grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-x-6 lg:[&>:first-child]:col-span-7";
const navLink = "inline-flex min-h-11 items-center text-[0.9375rem] font-medium transition-colors";

function Arrow() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path d="M3 9h11M10 4.5 14.5 9 10 13.5" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="overflow-x-clip">
      <a
        className="absolute -top-25 left-[var(--gutter)] z-100 rounded-sm bg-charcoal px-4 py-3 font-semibold text-off-white focus:top-3"
        href="#main"
      >
        Skip to content
      </a>

      <header className="absolute inset-x-0 top-0 z-10 flex h-[var(--nav-h)] items-center gap-10 px-[var(--gutter)]">
        <a
          href="#top"
          className="inline-flex min-h-11 items-center gap-2.5 no-underline"
          aria-label="Ropely, back to top"
        >
          <Monogram className="h-[26px] w-auto" />
          <span className="font-display text-2xl leading-none font-bold tracking-[-0.03em]">ropely</span>
        </a>
        <nav aria-label="Main" className="ml-auto hidden gap-8 lg:flex">
          <a href="#services" className={cx(navLink, "no-underline hover:text-deep-violet")}>
            Services
          </a>
          <a href="#software" className={cx(navLink, "no-underline hover:text-deep-violet")}>
            Software
          </a>
          <a href="#process" className={cx(navLink, "no-underline hover:text-deep-violet")}>
            How we work
          </a>
        </nav>
        <a
          href="#contact"
          className={cx(
            navLink,
            "ml-auto font-semibold underline decoration-2 underline-offset-[6px] hover:decoration-violet lg:ml-4",
          )}
        >
          Start a project
        </a>
      </header>

      <main id="main">
        {/* Hero: the R is the architecture. On desktop it fills the hero's height and bleeds off the right edge. */}
        <section
          id="top"
          className="relative z-1 flex min-h-[var(--hero-h)] flex-col pt-[var(--nav-h)] hero-geometry"
          aria-labelledby="hero-title"
        >
          <Monogram
            animated
            className={cx(
              "absolute top-[var(--nav-h)] -right-[150px] z-0 h-[470px] w-auto",
              "max-[359px]:-right-[110px] max-[359px]:h-[340px] md:-right-[170px] md:h-[560px]",
              "min-[1024px]:top-auto min-[1024px]:right-[-3vw] min-[1024px]:bottom-8 min-[1024px]:h-[var(--r-h)]",
            )}
          />
          <div
            className={cx(
              "relative z-1 container-page flex flex-1 flex-col justify-between gap-12 pt-[340px] pb-10",
              "max-[359px]:pt-[240px] min-[1024px]:pt-0 min-[1024px]:pb-8 md:pt-[420px]",
            )}
          >
            <div className="min-[1024px]:flex min-[1024px]:flex-1 min-[1024px]:flex-col min-[1024px]:justify-center">
              {/* sized by width and height, so wide-but-short laptop screens keep everything in view */}
              <h1
                id="hero-title"
                className="max-w-[13ch] text-[clamp(2.5rem,min(0.5rem+5.6vw,10.5svh),5.75rem)] leading-[1.03] tracking-[-0.035em]"
              >
                Websites, shops and the software behind&nbsp;them.
              </h1>
              <div className="min-[1024px]:max-w-[var(--copy-w)]">
                <p className="mt-6 max-w-[34em] text-[clamp(1.0625rem,0.95rem+0.35vw,1.25rem)] leading-[1.55] text-graphite">
                  Ropely is a digital studio in Wiesbaden. We design and build the tools that bring you more customers
                  and take manual work off your desk, with one team from first conversation to launch.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                  <a href="#contact" className="btn">
                    Tell us about your project
                    <Arrow />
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
                "max-[389px]:grid-cols-1 min-[1024px]:max-w-[min(var(--copy-w),560px)] min-[1024px]:justify-between min-[1024px]:text-base",
              )}
            >
              <li>More customers</li>
              <li>Less admin</li>
              <li>Room to grow</li>
            </ul>
          </div>
        </section>

        {/* Services: an index, not a card grid */}
        <section id="services" className="py-[clamp(80px,10vw,144px)]" aria-labelledby="services-title">
          <div className="container-page">
            <div className={cx(sectionHead, "lg:[&>:last-child]:col-start-9 lg:[&>:last-child]:col-end-[-1]")}>
              <h2 id="services-title" className={h2}>
                One studio for the whole build.
              </h2>
              <p className={sectionLede}>
                Start with one, or combine them. A shop needs a site people trust, and a busy site often needs a tool
                behind it.
              </p>
            </div>
            <ul>
              {services.map((s) => (
                <li
                  key={s.name}
                  className="grid gap-2 border-t border-rule-light pt-7 pb-8 last:border-b lg:grid-cols-12 lg:items-baseline lg:gap-x-6 lg:py-9"
                >
                  <h3 className="text-[clamp(1.625rem,1.2rem+1.3vw,2.25rem)] leading-[1.15] tracking-[-0.025em] lg:col-span-4">
                    {s.name}
                  </h3>
                  <p className="max-w-[28ch] font-display text-[1.1875rem]/[1.4] font-semibold tracking-[-0.01em] lg:col-span-4">
                    {s.outcome}
                  </p>
                  <p className="max-w-[44ch] text-slate lg:col-start-9 lg:col-end-[-1]">{s.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Positioning: software, demonstrated */}
        <section
          id="software"
          className="dark bg-charcoal py-[clamp(80px,10vw,144px)] text-off-white"
          aria-labelledby="software-title"
        >
          <div className="container-page">
            <div
              className={cx(
                sectionHead,
                "[&>:first-child]:max-w-[15ch] lg:[&>:last-child]:col-start-8 lg:[&>:last-child]:col-end-[-1]",
              )}
            >
              <h2 id="software-title" className={h2}>
                Some problems need more than a&nbsp;website.
              </h2>
              <p className="max-w-[46ch] text-lg/[1.55] text-mist">
                Plenty of studios can make you a good-looking site. We also build the tools behind it: ordering,
                booking, quoting and reporting, shaped around how your team already works. Switch between the two
                versions below to see the difference.
              </p>
            </div>
            <Workflow />
          </div>
        </section>

        {/* Audience: one sentence, not four boxes */}
        <section className="pt-[clamp(80px,11vw,160px)] pb-[clamp(40px,5vw,72px)]" aria-labelledby="audience-title">
          <div className="container-page">
            <h2 id="audience-title" className="sr-only">
              Who we work with
            </h2>
            <p className="max-w-[30ch] font-display text-[clamp(1.625rem,0.9rem+2.4vw,3rem)] leading-[1.22] font-semibold tracking-[-0.025em] text-balance text-slate [&_em]:text-charcoal [&_em]:not-italic">
              We work with <em>local businesses</em> that need more of the right enquiries, <em>founders</em> turning an
              idea into a product people can use, <em>restaurants</em> that want orders to come to them directly, and{" "}
              <em>growing teams</em> that have outgrown spreadsheets.
            </p>
          </div>
        </section>

        {/* Process: one connected strand */}
        <section
          id="process"
          className="pt-[clamp(80px,9vw,128px)] pb-[clamp(96px,11vw,160px)]"
          aria-labelledby="process-title"
        >
          <div className="container-page">
            <div className={cx(sectionHead, "lg:[&>:last-child]:col-start-9 lg:[&>:last-child]:col-end-[-1]")}>
              <h2 id="process-title" className={h2}>
                One team, from first conversation to launch.
              </h2>
              <p className={sectionLede}>
                Strategy, design and engineering stay in one room, so nothing gets lost between people who never talk to
                each other.
              </p>
            </div>
            <ol
              className={cx(
                "relative grid gap-10 pl-10 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-0.5 before:bg-charcoal",
                "lg:grid-cols-4 lg:gap-6 lg:pt-12 lg:pl-0 lg:before:inset-x-0 lg:before:top-[7px] lg:before:bottom-auto lg:before:h-0.5 lg:before:w-auto",
              )}
            >
              {process.map((p) => (
                <li key={p.name} className="group relative">
                  <span
                    className="absolute top-1 -left-10 size-4 rounded-full border-2 border-charcoal bg-off-white group-last:bg-charcoal lg:-top-12 lg:left-0"
                    aria-hidden="true"
                  />
                  <h3 className="mb-2.5 text-2xl/[1.25] tracking-[-0.02em]">{p.name}</h3>
                  <p className="max-w-[34ch] text-graphite">{p.body}</p>
                </li>
              ))}
            </ol>
            <dl className="mt-[clamp(64px,8vw,104px)] grid gap-6 border-t border-rule-light pt-6 lg:grid-cols-3 [&_dd]:max-w-[36ch] [&_dd]:text-slate [&_dt]:mb-1 [&_dt]:font-semibold">
              <div>
                <dt>Plain language</dt>
                <dd>We explain technical choices in words you can repeat to your team.</dd>
              </div>
              <div>
                <dt>Built to last</dt>
                <dd>Fast, accessible and secure, so the work keeps paying off after launch.</dd>
              </div>
              <div>
                <dt>One contact</dt>
                <dd>One person who knows your project, not a ticket number.</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Close: the R returns */}
        <section
          id="contact"
          className="dark relative overflow-hidden bg-charcoal py-[clamp(80px,10vw,144px)] text-off-white"
          aria-labelledby="contact-title"
        >
          <Monogram className="absolute -bottom-[170px] -left-[90px] hidden h-[560px] w-auto min-[1000px]:block" />
          <div className="relative container-page grid gap-12 min-[1000px]:min-h-[680px] min-[1000px]:grid-cols-12 min-[1000px]:gap-x-6">
            <div className="min-[1000px]:col-span-5">
              <h2
                id="contact-title"
                className="max-w-[14ch] text-[clamp(2rem,1.2rem+2.6vw,3.5rem)] leading-[1.08] tracking-[-0.03em]"
              >
                Tell us what slows your business down. We&rsquo;ll show you what to build.
              </h2>
              <p className="mt-6 max-w-[36ch] text-lg/[1.55] text-mist">
                A short message is enough. We&rsquo;ll come back with questions, an honest view on what&rsquo;s worth
                building and what it would take.
              </p>
            </div>
            <div className="min-[1000px]:col-start-7 min-[1000px]:col-end-[-1]">
              <EnquiryForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="dark border-t border-rule-dark bg-charcoal py-10 text-[0.9375rem] text-mist">
        <div className="container-page flex flex-wrap justify-between gap-6">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="inline-flex items-center gap-2.5" role="img" aria-label="Ropely">
              <Monogram className="h-6 w-auto" />
              <span
                className="font-display text-2xl leading-none font-bold tracking-[-0.03em] text-off-white"
                aria-hidden="true"
              >
                ropely
              </span>
            </span>
            <span>{site.tagline}</span>
          </div>
          <p className="text-left md:text-right">
            {site.descriptor} · {site.location}
            <br />© {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </footer>
    </div>
  );
}
