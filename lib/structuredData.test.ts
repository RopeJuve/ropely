import { describe, expect, it } from "vitest";

import { businessJsonLd, faqJsonLd, serializeJsonLd } from "@/lib/structuredData";

const business = {
  name: "Ropely",
  description: "A digital studio.",
  url: "https://example.com",
  email: "",
  address: { locality: "Wiesbaden", region: "Hesse", countryCode: "DE" },
  services: ["Online shops", "Custom software"],
};

describe("businessJsonLd", () => {
  it("describes the business with its address and one offer per service", () => {
    const data = businessJsonLd(business);

    expect(data).toMatchObject({
      "@type": "ProfessionalService",
      url: "https://example.com/",
      address: { addressLocality: "Wiesbaden", addressCountry: "DE" },
      hasOfferCatalog: {
        itemListElement: [{ itemOffered: { name: "Online shops" } }, { itemOffered: { name: "Custom software" } }],
      },
    });
  });

  it("adds the email only when there is one", () => {
    expect(businessJsonLd(business)).not.toHaveProperty("email");
    expect(businessJsonLd({ ...business, email: "hello@example.com" })).toHaveProperty("email", "hello@example.com");
  });
});

describe("faqJsonLd", () => {
  it("turns each question into a Question with its accepted answer", () => {
    const data = faqJsonLd([{ question: "What does it cost?", answer: "From €590." }]);

    expect(data).toEqual({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        { "@type": "Question", name: "What does it cost?", acceptedAnswer: { "@type": "Answer", text: "From €590." } },
      ],
    });
  });
});

describe("serializeJsonLd", () => {
  it("escapes < so the content can't close the script tag", () => {
    const json = serializeJsonLd({ text: "</script><script>alert(1)</script>" });

    expect(json).not.toContain("<");
    expect(JSON.parse(json)).toEqual({ text: "</script><script>alert(1)</script>" });
  });
});
