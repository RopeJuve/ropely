/**
 * Site-wide facts. Keep every value here real and reviewable.
 *
 * contactEmail: the inbox that receives project enquiries. Set
 * NEXT_PUBLIC_CONTACT_EMAIL in .env.local (and in your host's settings).
 * Until it is set, the enquiry form explains that enquiries are not
 * connected yet instead of silently dropping them.
 */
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
} as const;
