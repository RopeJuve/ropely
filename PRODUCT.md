# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (the user's choice). No app has been scaffolded yet. Router style, styling approach and hosting target are still open.

## Users

- Business owners who need more qualified enquiries or online sales.
- Founders who need a digital product partner.
- Restaurant and hospitality operators who want better direct ordering and smoother workflows.
- Growing teams who want to reduce manual administration.

## Product Purpose

Ropely is a digital studio based in Wiesbaden, Germany. It designs and builds websites, online shops, custom software, SaaS products, restaurant digital solutions and business automation for small and mid-sized businesses, startups and hospitality brands in Germany and Europe.

Primary user action: start a qualified project conversation with Ropely.

Business outcomes for clients: more customers, less manual work, clearer operations and technology that can grow with the business.

## Positioning

Ropely builds real software, not just websites. Alongside marketing sites and shops, it builds custom software, SaaS and business automation: tools built around a client's actual process. A brochure-site agency could not honestly make this claim.

## Operating Context

- Visitors judge Ropely by its site, so the landing page is itself evidence of the studio's craft.
- Visitors weigh a project conversation against other agencies and freelancers. They are usually not technical and need outcomes explained in plain language.

## Capabilities and Constraints

- Services: websites and landing pages, e-commerce, custom software and SaaS, restaurant digital solutions, business automation.
- Languages: the whole site is published in four site languages (GLOSSARY.md), German first: German, English, Macedonian and Serbian (Latin script). German is the default language at the main address; the others live under `/en`, `/mk` and `/sr`. The address alone decides the language, never the visitor's browser, location or a cookie (docs/adr/0001).
- Translations read naturally, not literally, and use the formal address in German, Macedonian and Serbian. Facts and prices are the same in every language, and "Ropely" always stays in Latin letters.
- A language is published only once its translation is approved. German, as the default language, is always served, so it must be approved before it goes live.
- Market: Germany first. Wider Europe and the Balkan region may be served.
- German legal pages (Impressum, Datenschutz) are required. Their content depends on real business details and the tracking setup.
- Pricing: websites have a one-time starting price. Monthly care is optional, booked separately and can be cancelled monthly (content/pricing.ts). Care covers hosting; without it the client pays a host directly. Never imply that care is required to get a website. The tax status is not confirmed, so no page states one. Software is quoted per project.
- Undecided: the contact/enquiry mechanism (form backend, booking tool), analytics/tracking.

## Brand Commitments

- Name: Ropely. Descriptor: Digital Studio. Tagline: "Connecting ideas with technology." (DE: "Ideen mit Technologie verbinden."). Service line: "Design. Develop. Grow."
- Brand idea: an invented name inspired by a rope, one strand made stronger through connection. Do not claim the name has a dictionary meaning.
- Voice: confident, approachable, professional, plain-language, specific and results-focused. Avoid jargon and empty superlatives.
- Logo: the selected Connected R concept, `assets/logo/ropely-logo-concept-01-selected.png`. It is a concept reference, not production vector artwork yet.
- Brand palette, type and logo rules live in DESIGN.md and the supplied Ropely Brand Book. They are binding.
- Anti-references: generic web agencies, template-driven SaaS landing pages, overused purple gradients, glassmorphism, fake metrics, fake testimonials, vague corporate jargon and decorative UI without purpose.

## Evidence on Hand

- Brand assets: the logo concept PNG above. The earlier SVG logo drafts are not in the repository.
- Not yet confirmed: real case studies, client testimonials, client logos, founder/team details and photos. Until the user supplies them, no page may show proof of this kind, and none may be invented.

## Product Principles

1. **Business first.** Lead with the client's outcome. Describe deliverables second and technology last.
2. **Software credibility.** Show that Ropely can build working tools and automation, not only pages.
3. **Evidence over hype.** Use only real proof. Where none exists, earn trust through clarity of offer and process.
4. **One connected process.** Strategy, design and engineering stay joined from first conversation to launch.
5. **Built to last.** Performance, accessibility, security and maintainability are part of the offer.

## Accessibility & Inclusion

Target WCAG 2.2 AA for text and controls, including keyboard operation, visible focus and reduced-motion support.
