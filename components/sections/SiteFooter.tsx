import { Logo } from "@/components/ui/Logo";
import type { SiteCopy } from "@/content/copy/types";
import { site } from "@/lib/site";

export function SiteFooter({ copy }: { copy: SiteCopy["footer"] }) {
  return (
    <footer className="dark border-t border-rule-dark bg-charcoal py-10 text-[0.9375rem] text-mist">
      <div className="container-page flex flex-wrap justify-between gap-6">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <Logo size="small" className="text-off-white" />
          <span>{copy.tagline}</span>
        </div>
        <p className="text-left md:text-right">
          {copy.descriptor} · {copy.location}
          <br />© {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}
