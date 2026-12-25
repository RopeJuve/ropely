import type { Metadata, Viewport } from "next";
import { Instrument_Sans, JetBrains_Mono, Sora } from "next/font/google";

import { layoutLanguage } from "@/app/pageLanguage";
import { siteCopy } from "@/content/copy";
import { languageTags, shareLocales } from "@/content/languages";
import { cx } from "@/lib/cx";
import { isApproved, publishedLanguages } from "@/lib/languages";
import { site } from "@/lib/site";

import "@/app/globals.css";

const sora = Sora({
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700"],
  variable: "--font-sora",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-instrument",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["500"],
  variable: "--font-jetbrains",
  display: "swap",
});

/** every published language's pages are made while building; next.config.ts gives German its address */
export function generateStaticParams() {
  return publishedLanguages.map((language) => ({ language }));
}

export async function generateMetadata(): Promise<Metadata> {
  const language = await layoutLanguage();
  const { meta } = siteCopy[language].home;
  // the addresses of a page and its versions are the page's own (lib/searchLinks.ts): the 404 inherits what is set here
  return {
    metadataBase: new URL(site.url),
    title: meta.title,
    description: meta.description,
    openGraph: {
      title: meta.shareTitle,
      description: meta.shareDescription,
      type: "website",
      locale: shareLocales[language],
    },
    // a draft can be read by whoever has its address, but it isn't offered to search engines
    robots: isApproved(language) ? undefined : { index: false },
  };
}

export const viewport: Viewport = {
  themeColor: site.themeColor,
};

export default async function RootLayout({ children }: LayoutProps<"/[language]">) {
  const language = await layoutLanguage();
  return (
    <html
      lang={languageTags[language]}
      className={cx(sora.variable, instrument.variable, jetbrains.variable)}
      // page changes start at the top at once; smooth scrolling stays for links within a page
      data-scroll-behavior="smooth"
    >
      {/* extensions such as Grammarly add attributes to <body> before hydration */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
