import type { NextConfig } from "next";

import { defaultLanguage } from "@/content/languages";
import { publishedLanguages } from "@/lib/languages";
import { malformedPath } from "@/lib/malformedPath";

/* German has no prefix (docs/adr/0001), but its pages are app/[language] like the others, so it is rewritten to /de. */

/** first segments that keep their meaning: the other published languages, and Next's own files */
const prefixedLanguages = publishedLanguages.filter((language) => language !== defaultLanguage);
const ownSegments = [...prefixedLanguages, "_next"];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  turbopack: { root: __dirname },
  // `npm run check:site` keeps its second build apart from the real one
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // fixed while building, so the 404 pages made per request agree with the routes below
  env: { SHOW_UNAPPROVED_LANGUAGES: process.env.SHOW_UNAPPROVED_LANGUAGES ?? "" },
  async redirects() {
    return [
      { source: `/${defaultLanguage}`, destination: "/", permanent: true },
      { source: `/${defaultLanguage}/:path*`, destination: "/:path*", permanent: true },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [],
      // after the files in public/ and the icon, which have one address for every language
      afterFiles: [
        { source: "/", destination: `/${defaultLanguage}` },
        // to an address that no page has, for the 404 in the address's language
        ...prefixedLanguages.map((language) => ({
          source: `/${language}/(${malformedPath})`,
          destination: `/${language}/malformed`,
        })),
        { source: `/(${malformedPath})`, destination: `/${defaultLanguage}/malformed` },
        {
          source: `/:path((?!(?:${ownSegments.join("|")})(?:/|$)).*)`,
          destination: `/${defaultLanguage}/:path`,
        },
      ],
      fallback: [],
    };
  },
};

export default nextConfig;
