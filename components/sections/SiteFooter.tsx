import { Logo } from "@/components/ui/Logo";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="dark border-t border-rule-dark bg-charcoal py-10 text-[0.9375rem] text-mist">
      <div className="container-page flex flex-wrap justify-between gap-6">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <Logo size="small" className="text-off-white" />
          <span>{site.tagline}</span>
        </div>
        <p className="text-left md:text-right">
          {site.descriptor} · {site.location}
          <br />© {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}
