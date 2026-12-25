import type { Metadata } from "next";

import { pageLanguage } from "@/app/pageLanguage";
import { Audience } from "@/components/sections/Audience";
import { Contact } from "@/components/sections/Contact";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Pricing } from "@/components/sections/Pricing";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { Software } from "@/components/sections/Software";
import { siteCopy } from "@/content/copy";
import { searchLinks } from "@/lib/searchLinks";

/* The layout gives the home page its title, description and share text. */
export async function generateMetadata(): Promise<Metadata> {
  return { alternates: searchLinks(await pageLanguage(), "/") };
}

/* The home page only composes sections; each section owns its layout and is given its part of the copy. */
export default async function Home() {
  const language = await pageLanguage();
  const copy = siteCopy[language];
  const { home } = copy;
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
        <Hero copy={home.hero} />
        <Services copy={home.services} />
        <Software copy={home.software} language={language} />
        <Audience copy={home.audience} />
        <Process copy={home.process} />
        <Pricing copy={home.pricing} language={language} />
        <Faq copy={home.faq} language={language} />
        <Contact copy={home.contact} />
      </main>
      <SiteFooter copy={copy.footer} />
    </div>
  );
}
