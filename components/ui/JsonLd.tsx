import { serializeJsonLd, type JsonLd as JsonLdData } from "@/lib/structuredData";

/** structured data for search engines; a plain <script>, because it is data, not code to run */
export function JsonLd({ data }: { data: JsonLdData }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}
