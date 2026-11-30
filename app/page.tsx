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

/* The home page only composes sections; each section owns its layout, and its lists and messages live in content/. */
export default function Home() {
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
        <Hero />
        <Services />
        <Software />
        <Audience />
        <Process />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
