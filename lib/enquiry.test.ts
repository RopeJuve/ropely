import { describe, expect, it } from "vitest";

import { en } from "@/content/copy/en";
import { buildMailto, enquiryPathFromHash, readEnquiry, validateEnquiry, type Enquiry } from "@/lib/enquiry";

const copy = en.home.contact.form;

const valid: Enquiry = {
  name: "Ana Weber",
  email: "ana@example.com",
  company: "Café Weber",
  message: "We take orders by phone and lose track of them.",
  needs: ["shop", "automation"],
};

describe("readEnquiry", () => {
  it("trims text fields, reads every chosen need and treats missing fields as empty", () => {
    const data = new FormData();
    data.set("name", "  Ana Weber ");
    data.set("email", "ana@example.com\n");
    data.append("needs", "website");
    data.append("needs", "automation");

    expect(readEnquiry(data)).toEqual({
      name: "Ana Weber",
      email: "ana@example.com",
      company: "",
      message: "",
      needs: ["website", "automation"],
    });
  });

  it("ignores a need the form doesn't offer", () => {
    const data = new FormData();
    data.append("needs", "Website or landing page");
    data.append("needs", "shop");

    expect(readEnquiry(data).needs).toEqual(["shop"]);
  });
});

describe("validateEnquiry", () => {
  it("accepts a complete enquiry", () => {
    expect(validateEnquiry(valid, copy.errors)).toEqual({});
  });

  it("reports every missing field, in form order", () => {
    const errors = validateEnquiry({ ...valid, name: "", email: "", message: "" }, copy.errors);

    expect(Object.keys(errors)).toEqual(["name", "email", "message"]);
    expect(errors.email).toBe(copy.errors.emailMissing);
  });

  it.each(["ana@example", "ana.example.com", "ana @example.com"])("rejects the incomplete address %s", (email) => {
    expect(validateEnquiry({ ...valid, email }, copy.errors).email).toBe(copy.errors.emailInvalid);
  });

  it("asks for more than a few characters of project description", () => {
    expect(validateEnquiry({ ...valid, message: "Shop pls" }, copy.errors).message).toBe(copy.errors.messageTooShort);
  });
});

describe("buildMailto", () => {
  it("addresses the inbox and carries the enquiry in subject and body", () => {
    const url = new URL(buildMailto(valid, "hello@ropely.test", copy));

    expect(url.protocol).toBe("mailto:");
    expect(url.pathname).toBe("hello@ropely.test");
    expect(url.searchParams.get("subject")).toBe("Project enquiry from Ana Weber, Café Weber");
    expect(url.searchParams.get("body")).toBe(
      [
        "Name: Ana Weber",
        "Email: ana@example.com",
        "Company: Café Weber",
        "Looking for: Online shop, Automation & integrations",
        "",
        "We take orders by phone and lose track of them.",
      ].join("\n"),
    );
  });

  it("writes the email in the language of the copy", () => {
    const translated = {
      needs: { ...copy.needs, shop: "Onlineshop", automation: "Automatisierung" },
      email: {
        subject: "Anfrage von {name}",
        subjectWithCompany: "Anfrage: {company} ({name})",
        name: "Name",
        email: "E-Mail",
        company: "Unternehmen",
        needs: "Gesucht",
      },
    } as const;
    const url = new URL(buildMailto(valid, "hello@ropely.test", translated));

    expect(url.searchParams.get("subject")).toBe("Anfrage: Café Weber (Ana Weber)");
    expect(url.searchParams.get("body")).toContain("Unternehmen: Café Weber\nGesucht: Onlineshop, Automatisierung");
  });

  it("leaves out the company and needs lines when they are empty", () => {
    const url = new URL(buildMailto({ ...valid, company: "", needs: [] }, "hello@ropely.test", copy));

    expect(url.searchParams.get("subject")).toBe("Project enquiry from Ana Weber");
    expect(url.searchParams.get("body")).not.toMatch(/Company:|Looking for:/);
  });
});

describe("enquiryPathFromHash", () => {
  it("opens the website and software paths from their pricing links", () => {
    expect(enquiryPathFromHash("#website-quote")).toBe("website");
    expect(enquiryPathFromHash("#software-project")).toBe("software");
  });

  it.each(["", "#contact", "#pricing"])("treats %j as the general path", (hash) => {
    expect(enquiryPathFromHash(hash)).toBe("general");
  });
});
