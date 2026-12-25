import type { Metadata } from "next";

import { pageLanguage } from "@/app/pageLanguage";
import { PlateVistaClose } from "@/components/sections/PlateVistaClose";
import { PlateVistaFlow } from "@/components/sections/PlateVistaFlow";
import { PlateVistaIntro } from "@/components/sections/PlateVistaIntro";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { siteCopy } from "@/content/copy";
import { shareLocales } from "@/content/languages";
import { plateVista as product } from "@/content/products";
import { searchLinks } from "@/lib/searchLinks";

export async function generateMetadata(): Promise<Metadata> {
  const language = await pageLanguage();
  const { title, description } = siteCopy[language].plateVista.meta;
  return {
    title,
    description,
    alternates: searchLinks(language, product.href),
    openGraph: { title, description, type: "website", locale: shareLocales[language] },
  };
}

/* Plate Vista's product page: what it is, then one order followed screen by screen */
export default async function PlateVistaPage() {
  const language = await pageLanguage();
  const copy = siteCopy[language];
  const { plateVista } = copy;
  return (
    <div className="overflow-x-clip">
      <a
        className="absolute -top-25 left-[var(--gutter)] z-100 rounded-sm bg-charcoal px-4 py-3 font-semibold text-off-white focus:top-3"
        href="#main"
      >
        {copy.skipLink}
      </a>
      <SiteHeader copy={copy.header} language={language} />
      <main id="main">
        <PlateVistaIntro copy={plateVista.intro} screens={plateVista.screens} language={language} />
        <PlateVistaFlow copy={plateVista.flow} screens={plateVista.screens} />
        <PlateVistaClose copy={plateVista.close} language={language} />
      </main>
      <SiteFooter copy={copy.footer} />
    </div>
  );
}
