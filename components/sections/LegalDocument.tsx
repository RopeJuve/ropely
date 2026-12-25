import { cx } from "@/lib/cx";

type LegalDocumentProps = {
  title: string;
  /** the German name of the page, shown under the title so visitors who look for it find it */
  germanTitle: string;
  children: React.ReactNode;
};

/*
 * A plain reading page for legal text: one column at a comfortable measure, h2s for each part.
 * Styles for the children are set here once, so the pages hold only their words.
 */
export function LegalDocument({ title, germanTitle, children }: LegalDocumentProps) {
  return (
    <article
      id="top"
      className="pt-[calc(var(--nav-h)+clamp(2.5rem,6vw,5rem))] pb-section"
      aria-labelledby="legal-title"
    >
      <div className="container-page">
        <h1
          id="legal-title"
          className="max-w-[16ch] text-[clamp(2.25rem,1.5rem+2.6vw,3.75rem)] leading-[1.06] tracking-[-0.03em]"
        >
          {title}
        </h1>
        <p className="mt-3 text-lg text-slate" lang="de">
          {germanTitle}
        </p>
        <div
          className={cx(
            "mt-12 max-w-[68ch] border-t border-rule-light pt-4 text-pretty",
            "[&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-2xl/[1.25] [&_h2]:font-bold [&_h2]:tracking-[-0.02em]",
            "[&_h3]:mt-6 [&_h3]:font-display [&_h3]:text-[1.1875rem]/[1.4] [&_h3]:font-semibold",
            "[&_address]:mt-3 [&_address]:not-italic [&_li]:mt-1.5 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5",
            "[&_a]:underline [&_a]:decoration-1 [&_a]:underline-offset-[0.2em] [&_a:hover]:decoration-violet",
          )}
        >
          {children}
        </div>
      </div>
    </article>
  );
}
