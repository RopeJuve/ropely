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
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
} as const;
