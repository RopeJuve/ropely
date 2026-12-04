/**
 * Site-wide facts. Keep every value here real and reviewable.
 *
 * contactEmail: the inbox that receives project enquiries. Set
 * NEXT_PUBLIC_CONTACT_EMAIL in .env.local (and in your host's settings).
 * Until it is set, the enquiry form explains that enquiries are not
 * connected yet instead of silently dropping them.
 *
 * url: the address the site is published at, without a trailing slash. It
 * builds canonical links, the sitemap and structured data. Set
 * NEXT_PUBLIC_SITE_URL once a custom domain is live.
 *
 * legal: the details the Impressum and privacy policy must show (§ 5 DDG,
 * Art. 13 GDPR). Every one of them must be the real, current business detail.
 */
type LegalDetails = {
  /** the person (or company and its legal representative) responsible for the site */
  owner: string;
  street: string;
  postalCode: string;
  city: string;
  country: string;
  /** a direct line; § 5 DDG asks for a fast, direct way to reach you besides email */
  phone: string;
  /** VAT ID (USt-IdNr.) under § 27a UStG; leave empty if you don't have one */
  vatId: string;
  /** month and year the privacy policy was last reviewed */
  privacyUpdated: string;
};

const legal: LegalDetails = {
  owner: "",
  street: "",
  postalCode: "",
  city: "Wiesbaden",
  country: "Germany",
  phone: "",
  vatId: "",
  privacyUpdated: "December 2026",
};

export const site = {
  name: "Ropely",
  descriptor: "Digital Studio",
  tagline: "Connecting ideas with technology.",
  location: "Wiesbaden, Germany",
  locale: "en_GB",
  title: "Ropely: websites, shops and custom software from Wiesbaden",
  description:
    "Ropely is a digital studio in Wiesbaden. We design and build websites, landing pages, online shops, custom software and automation, with clear starting prices for websites.",
  shareDescription: "Websites, online shops and the software behind them. Designed and built in Wiesbaden.",
  // the browser UI colour; matches --color-off-white in app/globals.css
  themeColor: "#f5f3ee",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://ropely.netlify.app").replace(/\/$/, ""),
  address: { locality: "Wiesbaden", region: "Hesse", countryCode: "DE" },
  legal,
} as const;
