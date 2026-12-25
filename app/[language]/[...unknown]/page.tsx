import { notFound } from "next/navigation";

// without this the browser replaces the 404's title with the home page's
export { generateMetadata } from "@/app/[language]/not-found";

/** answered per request and never stored, so guessed addresses don't fill the cache */
export const dynamic = "force-dynamic";

/* Every address no other page has: it gives the 404 page in the address's language, which app/not-found can't know */
export default function UnknownAddress() {
  notFound();
}
