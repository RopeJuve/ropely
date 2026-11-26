"use client";

import { useId, useState, type FormEvent } from "react";

import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { enquiryMessages, enquiryNeeds } from "@/content/enquiry";
import { cx } from "@/lib/cx";
import { buildMailto, readEnquiry, validateEnquiry, type EnquiryErrors } from "@/lib/enquiry";
import { site } from "@/lib/site";

type Status = keyof typeof enquiryMessages.status;
type FieldName = "name" | "email" | "company" | "message";

const label = "text-[0.9375rem] font-semibold text-off-white";
const input = cx(
  "min-h-[52px] w-full rounded-sm border border-rule-input bg-graphite px-4 py-3.5 text-base text-off-white caret-lavender",
  "transition-colors placeholder:text-mist hover:border-mist",
  "focus-visible:border-lavender focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-lavender",
  "aria-[invalid=true]:border-error-border",
);
const error = "text-[0.9375rem] text-error";

export function EnquiryForm() {
  const id = useId();
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const enquiry = readEnquiry(new FormData(event.currentTarget));
    const nextErrors = validateEnquiry(enquiry);

    setErrors(nextErrors);
    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      document.getElementById(`${id}-${firstInvalid}`)?.focus();
      return;
    }

    if (!site.contactEmail) {
      if (process.env.NODE_ENV !== "production") {
        console.warn("Set NEXT_PUBLIC_CONTACT_EMAIL to connect the enquiry form.");
      }
      setStatus("unavailable");
      return;
    }

    window.location.href = buildMailto(enquiry, site.contactEmail);
    setStatus("opened");
  }

  /** shared wiring for every text field: id, name, and the link to its error message */
  const field = (name: FieldName) => {
    const message = name === "company" ? undefined : errors[name];
    return {
      id: `${id}-${name}`,
      name,
      "aria-invalid": message ? true : undefined,
      "aria-describedby": message ? `${id}-${name}-error` : undefined,
      // password-manager extensions (e.g. Dashlane) tag form fields before hydration
      suppressHydrationWarning: true,
    };
  };

  const fieldError = (name: keyof EnquiryErrors) =>
    errors[name] && (
      <p id={`${id}-${name}-error`} className={error}>
        {errors[name]}
      </p>
    );

  return (
    <form className="grid gap-7" onSubmit={handleSubmit} noValidate suppressHydrationWarning>
      <div className="grid gap-7 md:grid-cols-2 md:gap-6">
        <div className="grid gap-2.5">
          <label htmlFor={`${id}-name`} className={label}>
            Your name
          </label>
          <input {...field("name")} type="text" autoComplete="name" required className={input} />
          {fieldError("name")}
        </div>
        <div className="grid gap-2.5">
          <label htmlFor={`${id}-email`} className={label}>
            Email
          </label>
          <input {...field("email")} type="email" autoComplete="email" inputMode="email" required className={input} />
          {fieldError("email")}
        </div>
      </div>

      <div className="grid gap-2.5">
        <label htmlFor={`${id}-company`} className={label}>
          Company <span className="font-normal text-mist">(optional)</span>
        </label>
        <input {...field("company")} type="text" autoComplete="organization" className={input} />
      </div>

      <fieldset className="grid min-w-0 gap-2.5">
        <legend className={cx(label, "mb-2.5")}>What do you need?</legend>
        <div className="flex flex-wrap gap-2.5">
          {enquiryNeeds.map((need) => (
            <label key={need} className="group relative cursor-pointer">
              <input
                type="checkbox"
                name="needs"
                value={need}
                className="peer absolute inset-0 m-0 cursor-pointer opacity-0"
                suppressHydrationWarning
              />
              <span
                className={cx(
                  "inline-flex min-h-11 items-center rounded-sm border border-rule-input px-4 text-[0.9375rem] font-medium text-off-white",
                  "transition-colors group-hover:border-mist",
                  "peer-checked:border-off-white peer-checked:bg-off-white peer-checked:text-charcoal",
                  "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-lavender",
                )}
              >
                {need}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-2.5">
        <label htmlFor={`${id}-message`} className={label}>
          What slows your business down?
        </label>
        <textarea
          {...field("message")}
          rows={5}
          placeholder="For example: we take orders by phone and lose track during the rush."
          required
          className={cx(input, "min-h-[140px] resize-y")}
        />
        {fieldError("message")}
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-2">
        <button type="submit" className="btn" suppressHydrationWarning>
          Send enquiry
          <ArrowIcon />
        </button>
        <p className="max-w-[44ch] flex-[1_1_260px] text-[0.9375rem] text-mist" role="status">
          {enquiryMessages.status[status]}
        </p>
      </div>
    </form>
  );
}
