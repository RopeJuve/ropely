import type { Metadata } from "next";

import { PlateVistaClose } from "@/components/sections/PlateVistaClose";
import { PlateVistaFlow } from "@/components/sections/PlateVistaFlow";
import { PlateVistaIntro } from "@/components/sections/PlateVistaIntro";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { site } from "@/lib/site";

const title = `Plate Vista: restaurant ordering by ${site.name}`;
const description =
  "Plate Vista connects the guest's phone, the bar and kitchen board and the owner's dashboard. See how one order moves through it, screen by screen.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/products/plate-vista" },
  // this page's openGraph replaces the layout's, so it names the shared image again
  openGraph: {
    title,
    description,
    type: "website",
    locale: site.locale,
    siteName: site.name,
    images: "/opengraph-image",
  },
};

/* Plate Vista's product page: what it is, then one order followed screen by screen */
export default function PlateVistaPage() {
  return (
    <div className="overflow-x-clip">
      <a
        className="absolute -top-25 left-[var(--gutter)] z-100 rounded-sm bg-charcoal px-4 py-3 font-semibold text-off-white focus:top-3"
        href="#main"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <PlateVistaIntro />
        <PlateVistaFlow />
        <PlateVistaClose />
      </main>
      <SiteFooter />
    </div>
  );
}
