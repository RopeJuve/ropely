import type { Metadata } from "next";
import Link from "next/link";

import { LegalDocument } from "@/components/sections/LegalDocument";
import { LegalPageShell } from "@/components/sections/LegalPageShell";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Privacy policy (Datenschutzerklärung) | ${site.name}`,
  description: `How ${site.name} handles personal data on this website: hosting, enquiries by email and your rights under the GDPR.`,
  alternates: { canonical: "/datenschutz" },
};

/*
 * Written for how the site works today: static pages on Netlify, fonts served from our own domain,
 * no cookies, no analytics, and an enquiry form that only opens the visitor's email app.
 * Update this page before adding tracking, a form backend, embeds or any other third-party service.
 */
export default function DatenschutzPage() {
  const { legal, contactEmail } = site;

  return (
    <LegalPageShell>
      <LegalDocument title="Privacy policy" germanTitle="Datenschutzerklärung">
        <p>
          This policy explains what personal data is processed when you visit this website or contact us, why, and what
          rights you have under the EU General Data Protection Regulation (GDPR).
        </p>

        <h2>1. Who is responsible</h2>
        <p>The controller for data processing on this website is:</p>
        <address>
          {legal.owner}
          <br />
          {legal.street}
          <br />
          {legal.postalCode} {legal.city}, {legal.country}
          <br />
          Email: {contactEmail ? <a href={`mailto:${contactEmail}`}>{contactEmail}</a> : null}
        </address>
        <p>
          Full contact details are in the <Link href="/impressum">legal notice</Link>.
        </p>

        <h2>2. What this website does not do</h2>
        <p>
          This website sets no cookies, uses no analytics or tracking tools, shows no advertising and embeds no content
          from social networks or video platforms. Fonts are served from our own domain, so your browser does not
          connect to Google or other font providers when you visit.
        </p>

        <h2>3. Hosting and server logs</h2>
        <p>
          The website is hosted by Netlify, Inc., USA. When you open a page, your browser sends technical data that the
          hosting servers record automatically in log files:
        </p>
        <ul>
          <li>your IP address</li>
          <li>the date and time of the request</li>
          <li>the page or file requested</li>
          <li>the website you came from (referrer), if your browser sends it</li>
          <li>your browser type, version and operating system</li>
        </ul>
        <p>
          This data is needed to deliver the website, keep it secure and find errors. The legal basis is our legitimate
          interest in a secure, working website (Art. 6 (1) (f) GDPR). Netlify processes this data on our behalf under a
          data processing agreement. Because Netlify is based in the USA, data may be transferred there; Netlify relies
          on the EU–US Data Privacy Framework and the EU Standard Contractual Clauses for such transfers. Details are in{" "}
          <a href="https://www.netlify.com/privacy/" rel="noopener noreferrer">
            Netlify&rsquo;s privacy policy
          </a>
          .
        </p>

        <h2>4. Contacting us</h2>
        <p>
          The enquiry form on this website does not send anything to a server. It only opens your own email program with
          your message filled in. Nothing is transmitted until you press send there.
        </p>
        <p>
          When you email us, we process the details you give us (such as your name, email address, company and message)
          to answer your enquiry and, if you wish, to prepare an offer. The legal basis is Art. 6 (1) (b) GDPR (steps
          before a contract) or, for general questions, our legitimate interest in answering them (Art. 6 (1) (f) GDPR).
          We delete your enquiry once it has been dealt with, unless we must keep it for longer under commercial or tax
          law, for example because a contract follows.
        </p>

        <h2>5. Your rights</h2>
        <p>You have the right to:</p>
        <ul>
          <li>access the personal data we hold about you (Art. 15 GDPR)</li>
          <li>have incorrect data corrected (Art. 16 GDPR)</li>
          <li>have your data deleted (Art. 17 GDPR)</li>
          <li>restrict how we process it (Art. 18 GDPR)</li>
          <li>receive your data in a common, machine-readable format (Art. 20 GDPR)</li>
          <li>
            object at any time to processing based on our legitimate interests, for reasons arising from your particular
            situation (Art. 21 GDPR)
          </li>
        </ul>
        <p>To use any of these rights, email us at the address above.</p>
        <p>
          You also have the right to complain to a data protection supervisory authority (Art. 77 GDPR). The authority
          responsible for us is the Hessian Commissioner for Data Protection and Freedom of Information (Der Hessische
          Beauftragte für Datenschutz und Informationsfreiheit),{" "}
          <a href="https://datenschutz.hessen.de/" rel="noopener noreferrer">
            datenschutz.hessen.de
          </a>
          .
        </p>

        <h2>6. Changes to this policy</h2>
        <p>We update this policy when the website or the law changes. Last updated: {legal.privacyUpdated}.</p>
      </LegalDocument>
    </LegalPageShell>
  );
}
