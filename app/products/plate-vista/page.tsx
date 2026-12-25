import type { Metadata } from "next";

import { PlateVistaClose } from "@/components/sections/PlateVistaClose";
import { PlateVistaFlow } from "@/components/sections/PlateVistaFlow";
import { PlateVistaIntro } from "@/components/sections/PlateVistaIntro";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { siteCopy } from "@/content/copy";
import { shareLocales, type SiteLanguage } from "@/content/languages";

const language: SiteLanguage = "en";
const copy = siteCopy[language];
const { plateVista } = copy;
const { title, description } = plateVista.meta;

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", locale: shareLocales[language] },
};

/* Plate Vista's product page: what it is, then one order followed screen by screen */
export default function PlateVistaPage() {
  return (
    <div className="overflow-x-clip">
      <a
        className="absolute -top-25 left-[var(--gutter)] z-100 rounded-sm bg-charcoal px-4 py-3 font-semibold text-off-white focus:top-3"
        href="#main"
      >
        {copy.skipLink}
      </a>
      <SiteHeader copy={copy.header} />
      <main id="main">
        <PlateVistaIntro copy={plateVista.intro} screens={plateVista.screens} />
        <PlateVistaFlow copy={plateVista.flow} screens={plateVista.screens} />
        <PlateVistaClose copy={plateVista.close} />
      </main>
      <SiteFooter copy={copy.footer} />
    </div>
  );
}
