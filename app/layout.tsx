import type { Metadata, Viewport } from "next";
import { Instrument_Sans, JetBrains_Mono, Sora } from "next/font/google";

import { JsonLd } from "@/components/ui/JsonLd";
import { services } from "@/content/services";
import { cx } from "@/lib/cx";
import { site } from "@/lib/site";
import { businessJsonLd } from "@/lib/structuredData";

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

/* Defaults for every page. Each page sets its own canonical path, so a subpage never points at the home page. */
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  applicationName: site.name,
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  openGraph: {
    title: `${site.name} ${site.descriptor}`,
    description: site.shareDescription,
    type: "website",
    locale: site.locale,
    siteName: site.name,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: site.themeColor,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={cx(sora.variable, instrument.variable, jetbrains.variable)}>
      {/* extensions such as Grammarly add attributes to <body> before hydration */}
      <body suppressHydrationWarning>
        <JsonLd
          data={businessJsonLd({
            name: site.name,
            description: site.description,
            url: site.url,
            email: site.contactEmail,
            address: site.address,
            services: services.map((service) => service.name),
          })}
        />
        {children}
      </body>
    </html>
  );
}
