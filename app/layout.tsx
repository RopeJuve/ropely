import type { Metadata, Viewport } from "next";
import { Instrument_Sans, JetBrains_Mono, Sora } from "next/font/google";

import { siteCopy } from "@/content/copy";
import { shareLocales, type SiteLanguage } from "@/content/languages";
import { cx } from "@/lib/cx";
import { site } from "@/lib/site";

import "./globals.css";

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

const language: SiteLanguage = "en";
const { meta } = siteCopy[language].home;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  openGraph: {
    title: meta.shareTitle,
    description: meta.shareDescription,
    type: "website",
    locale: shareLocales[language],
  },
};

export const viewport: Viewport = {
  themeColor: site.themeColor,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang={language}
      className={cx(sora.variable, instrument.variable, jetbrains.variable)}
      // page changes start at the top at once; smooth scrolling stays for links within a page
      data-scroll-behavior="smooth"
    >
      {/* extensions such as Grammarly add attributes to <body> before hydration */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
