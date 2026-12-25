import { SiteFooter } from "@/components/sections/SiteFooter";
import { SiteHeader } from "@/components/sections/SiteHeader";

/** header, skip link and footer around a page that is not the home page */
export function LegalPageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-x-clip">
      <a
        className="absolute -top-25 left-[var(--gutter)] z-100 rounded-sm bg-charcoal px-4 py-3 font-semibold text-off-white focus:top-3"
        href="#main"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
    </div>
  );
}
