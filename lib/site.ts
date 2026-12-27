/**
 * Site-wide facts that are the same in every language; translated text lives in content/copy.
 * Keep every value here real and reviewable.
 *
 * contactEmail: the inbox that receives project enquiries. Set
 * NEXT_PUBLIC_CONTACT_EMAIL in .env.local (and in your host's settings).
 * Until it is set, the enquiry form explains that enquiries are not
 * connected yet instead of silently dropping them.
 *
 * url: the address the site is published at, without a trailing slash. It
 * builds the full addresses search engines are given. Set
 * NEXT_PUBLIC_SITE_URL once a custom domain is live.
 */
export const site = {
  name: "Ropely",
  // the browser UI colour in each theme; matches --color-ground in app/globals.css
  themeColor: { light: "#f5f3ee", dark: "#111114" },
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://ropely.netlify.app").replace(/\/$/, ""),
} as const;
