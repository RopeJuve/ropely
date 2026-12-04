import type { MetadataRoute } from "next";

import { site } from "@/lib/site";

/** every public page; add new routes here */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/products/plate-vista`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/impressum`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${site.url}/datenschutz`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
