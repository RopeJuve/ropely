import type { Metadata } from "next";
import Link from "next/link";

import { LegalDocument } from "@/components/sections/LegalDocument";
import { LegalPageShell } from "@/components/sections/LegalPageShell";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Legal notice (Impressum) | ${site.name}`,
  description: `Legal notice for ${site.name}, ${site.descriptor} in ${site.location}, as required by § 5 DDG.`,
  alternates: { canonical: "/impressum" },
};

/* The provider identification German law requires (§ 5 DDG, § 18 (2) MStV). Every detail comes from lib/site.ts. */
export default function ImpressumPage() {
  const { legal, contactEmail } = site;

  return (
    <LegalPageShell>
      <LegalDocument title="Legal notice" germanTitle="Impressum">
        <h2>Information according to § 5 DDG</h2>
        <address>
          {legal.owner}
          <br />
          {site.name} {site.descriptor}
          <br />
          {legal.street}
          <br />
          {legal.postalCode} {legal.city}
          <br />
          {legal.country}
        </address>

        <h2>Contact</h2>
        <p>
          {legal.phone && (
            <>
              Phone: <a href={`tel:${legal.phone.replace(/[^\d+]/g, "")}`}>{legal.phone}</a>
              <br />
            </>
          )}
          Email: {contactEmail ? <a href={`mailto:${contactEmail}`}>{contactEmail}</a> : null}
        </p>

        {legal.vatId && (
          <>
            <h2>VAT ID</h2>
            <p>VAT identification number according to § 27a of the German VAT Act (UStG): {legal.vatId}</p>
          </>
        )}

        <h2>Responsible for content according to § 18 (2) MStV</h2>
        <p>{legal.owner}, address as above.</p>

        <h2>Consumer dispute resolution</h2>
        <p>
          We are not willing or obliged to take part in dispute resolution proceedings before a consumer arbitration
          board.
        </p>

        <h2>Privacy</h2>
        <p>
          How we handle personal data is explained in our <Link href="/datenschutz">privacy policy</Link>.
        </p>
      </LegalDocument>
    </LegalPageShell>
  );
}
