import type { EnquiryCopy } from "@/content/copy/types";
import { enquiryNeeds, enquiryPathKeys, enquiryPaths, type EnquiryNeed, type EnquiryPath } from "@/content/enquiry";
import { fill } from "@/lib/fill";

/**
 * The enquiry form's logic, free of React and the DOM:
 * read the submitted fields, validate them, and build the email that carries them.
 */

export type Enquiry = {
  name: string;
  email: string;
  company: string;
  message: string;
  needs: EnquiryNeed[];
};

/** fields that can be invalid, in the order the form shows them (the first one gets focus) */
export type EnquiryErrors = Partial<Record<"name" | "email" | "message", string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const minMessageLength = 10;

/** reads the form's named fields and trims them; a missing field reads as "", and unknown needs are left out */
export function readEnquiry(data: FormData): Enquiry {
  const text = (key: string) => String(data.get(key) ?? "").trim();
  const chosen = data.getAll("needs");
  return {
    name: text("name"),
    email: text("email"),
    company: text("company"),
    message: text("message"),
    needs: enquiryNeeds.filter((need) => chosen.includes(need)),
  };
}

/** returns a message from `errors` for each invalid field; an empty object means the enquiry can be sent */
export function validateEnquiry(enquiry: Enquiry, errors: EnquiryCopy["errors"]): EnquiryErrors {
  const result: EnquiryErrors = {};
  if (!enquiry.name) result.name = errors.nameMissing;
  if (!enquiry.email) result.email = errors.emailMissing;
  else if (!emailPattern.test(enquiry.email)) result.email = errors.emailInvalid;
  if (enquiry.message.length < minMessageLength) result.message = errors.messageTooShort;
  return result;
}

/** a mailto: URL addressed to `inbox`, with the enquiry as subject and body, written in the language of `copy` */
export function buildMailto(enquiry: Enquiry, inbox: string, copy: Pick<EnquiryCopy, "email" | "needs">): string {
  const { email } = copy;
  const { name, company } = enquiry;
  const subject = company ? fill(email.subjectWithCompany, { name, company }) : fill(email.subject, { name });
  const lines = [
    `${email.name}: ${name}`,
    `${email.email}: ${enquiry.email}`,
    ...(company ? [`${email.company}: ${company}`] : []),
    ...(enquiry.needs.length > 0
      ? [`${email.needs}: ${enquiry.needs.map((need) => copy.needs[need]).join(", ")}`]
      : []),
    "",
    enquiry.message,
  ];
  return `mailto:${inbox}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

/** the enquiry path a link hash opens ("#website-quote" → "website"); any other hash is the general path */
export function enquiryPathFromHash(hash: string): EnquiryPath {
  return enquiryPathKeys.find((key) => enquiryPaths[key].hash === hash) ?? "general";
}
