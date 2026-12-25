import type { SiteCopy } from "@/content/copy/types";

/* One sentence, not four boxes */
export function Audience({ copy }: { copy: SiteCopy["home"]["audience"] }) {
  return (
    <section className="pt-[clamp(5rem,11vw,10rem)] pb-[clamp(2.5rem,5vw,4.5rem)]" aria-labelledby="audience-title">
      <div className="container-page">
        <h2 id="audience-title" className="sr-only">
          {copy.title}
        </h2>
        <p className="max-w-[30ch] ink-in font-display text-[clamp(1.625rem,0.9rem+2.4vw,3rem)] leading-[1.22] font-semibold tracking-[-0.025em] text-balance text-slate [&_em]:text-charcoal [&_em]:not-italic">
          {copy.statement.map((part) =>
            typeof part === "string" ? part : <em key={part.emphasis}>{part.emphasis}</em>,
          )}
        </p>
      </div>
    </section>
  );
}
