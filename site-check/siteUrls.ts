/**
 * The public address each build is given in NEXT_PUBLIC_SITE_URL. The published build keeps the one `npm run build`
 * found, which vitest.site.mts reads from .env.local too; the preview gets one of its own, to show that it is used.
 */
export const siteUrls = {
  published: process.env.NEXT_PUBLIC_SITE_URL || "https://ropely.netlify.app",
  preview: "https://preview.ropely.example",
};
