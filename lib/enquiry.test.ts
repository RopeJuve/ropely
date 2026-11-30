import { describe, expect, it } from "vitest";

import { enquiryMessages } from "@/content/enquiry";
import { buildMailto, enquiryPathFromHash, readEnquiry, validateEnquiry, type Enquiry } from "@/lib/enquiry";

const valid: Enquiry = {
  name: "Ana Weber",
  email: "ana@example.com",
  company: "Café Weber",
  message: "We take orders by phone and lose track of them.",
  needs: ["Online shop", "Automation"],
};

describe("readEnquiry", () => {
  it("trims text fields, reads every chosen need and treats missing fields as empty", () => {
    const data = new FormData();
    data.set("name", "  Ana Weber ");
    data.set("email", "ana@example.com\n");
    data.append("needs", "Website");
    data.append("needs", "Automation");

    expect(readEnquiry(data)).toEqual({
      name: "Ana Weber",
      email: "ana@example.com",
      company: "",
      message: "",
      needs: ["Website", "Automation"],
    });
  });
});

describe("validateEnquiry", () => {
  it("accepts a complete enquiry", () => {
    expect(validateEnquiry(valid)).toEqual({});
  });

  it("reports every missing field, in form order", () => {
    const errors = validateEnquiry({ ...valid, name: "", email: "", message: "" });

    expect(Object.keys(errors)).toEqual(["name", "email", "message"]);
    expect(errors.email).toBe(enquiryMessages.errors.emailMissing);
  });

  it.each(["ana@example", "ana.example.com", "ana @example.com"])("rejects the incomplete address %s", (email) => {
    expect(validateEnquiry({ ...valid, email }).email).toBe(enquiryMessages.errors.emailInvalid);
  });

  it("asks for more than a few characters of project description", () => {
    expect(validateEnquiry({ ...valid, message: "Shop pls" }).message).toBe(enquiryMessages.errors.messageTooShort);
  });
});

describe("buildMailto", () => {
  it("addresses the inbox and carries the enquiry in subject and body", () => {
    const url = new URL(buildMailto(valid, "hello@ropely.test"));

    expect(url.protocol).toBe("mailto:");
    expect(url.pathname).toBe("hello@ropely.test");
    expect(url.searchParams.get("subject")).toBe("Project enquiry from Ana Weber, Café Weber");
    expect(url.searchParams.get("body")).toBe(
      [
        "Name: Ana Weber",
        "Email: ana@example.com",
        "Company: Café Weber",
        "Looking for: Online shop, Automation",
        "",
        "We take orders by phone and lose track of them.",
      ].join("\n"),
    );
  });

  it("leaves out the company and needs lines when they are empty", () => {
    const url = new URL(buildMailto({ ...valid, company: "", needs: [] }, "hello@ropely.test"));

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
