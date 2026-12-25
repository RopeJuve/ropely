/**
 * Builders for schema.org structured data (JSON-LD), so search engines and AI
 * assistants read the business and its answers without guessing.
 * Validate changes with https://validator.schema.org/.
 */

export type JsonLd = Record<string, unknown>;

type Business = {
  name: string;
  description: string;
  url: string;
  email: string;
  address: { locality: string; region: string; countryCode: string };
  services: readonly string[];
};

type Question = { question: string; answer: string };

/** the studio as a ProfessionalService, with the services it offers */
export function businessJsonLd(business: Business): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${business.url}/#business`,
    name: business.name,
    description: business.description,
    url: `${business.url}/`,
    logo: `${business.url}/icon.svg`,
    image: `${business.url}/opengraph-image`,
    ...(business.email ? { email: business.email } : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: business.address.locality,
      addressRegion: business.address.region,
      addressCountry: business.address.countryCode,
    },
    areaServed: [
      { "@type": "Country", name: "Germany" },
      { "@type": "Place", name: "Europe" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: business.services.map((service) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: service },
      })),
    },
  };
}

/** a page of questions and answers, matching what the visitor sees on the page */
export function faqJsonLd(questions: readonly Question[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

/** JSON for a <script type="application/ld+json">, with "<" escaped so content can never close the tag */
export function serializeJsonLd(data: JsonLd): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
