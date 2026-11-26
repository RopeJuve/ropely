"use client";

import { useId, useState } from "react";

import { cx } from "@/lib/cx";
import { site } from "@/lib/site";

const needs = [
  "Website",
  "Online shop",
  "Custom software",
  "Restaurant ordering",
  "Automation",
  "Not sure yet",
] as const;

type Errors = Partial<Record<"name" | "email" | "message", string>>;
type Status = "idle" | "opened" | "unavailable";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const company = String(data.get("company") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const chosen = data.getAll("needs").map(String);

    const next: Errors = {};
    if (!name) next.name = "Please add your name so we know who to reply to.";
    if (!email) next.email = "Please add your email address so we can reply.";
    else if (!emailPattern.test(email))
      next.email = "That email address looks incomplete. Check for a missing @ or domain.";
    if (message.length < 10) next.message = "Tell us a little about your project, even one or two sentences.";

    setErrors(next);
    const firstInvalid = Object.keys(next)[0];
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

    const subject = `Project enquiry from ${name}${company ? `, ${company}` : ""}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      company ? `Company: ${company}` : false,
      chosen.length > 0 && `Looking for: ${chosen.join(", ")}`,
      "",
      message,
    ]
      .filter((line): line is string => typeof line === "string")
      .join("\n");

    window.location.href = `mailto:${site.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("opened");
  }

  const field = (name: keyof Errors) => ({
    id: `${id}-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id}-${name}-error` : undefined,
    // password-manager extensions (e.g. Dashlane) tag form fields before hydration
    suppressHydrationWarning: true,
  });

  return (
    <form className="grid gap-7" onSubmit={handleSubmit} noValidate suppressHydrationWarning>
      <div className="grid gap-7 md:grid-cols-2 md:gap-6">
        <div className="grid gap-2.5">
          <label htmlFor={`${id}-name`} className={label}>
            Your name
          </label>
          <input {...field("name")} type="text" autoComplete="name" required className={input} />
          {errors.name && (
            <p id={`${id}-name-error`} className={error}>
              {errors.name}
            </p>
          )}
        </div>
        <div className="grid gap-2.5">
          <label htmlFor={`${id}-email`} className={label}>
            Email
          </label>
          <input {...field("email")} type="email" autoComplete="email" inputMode="email" required className={input} />
          {errors.email && (
            <p id={`${id}-email-error`} className={error}>
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-2.5">
        <label htmlFor={`${id}-company`} className={label}>
          Company <span className="font-normal text-mist">(optional)</span>
        </label>
        <input
          id={`${id}-company`}
          name="company"
          type="text"
          autoComplete="organization"
          className={input}
          suppressHydrationWarning
        />
      </div>

      <fieldset className="grid min-w-0 gap-2.5">
        <legend className={cx(label, "mb-2.5")}>What do you need?</legend>
        <div className="flex flex-wrap gap-2.5">
          {needs.map((need) => (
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
        {errors.message && (
          <p id={`${id}-message-error`} className={error}>
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-2">
        <button type="submit" className="btn" suppressHydrationWarning>
          Send enquiry
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M3 9h11M10 4.5 14.5 9 10 13.5" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
        </button>
        <p className="max-w-[44ch] flex-[1_1_260px] text-[0.9375rem] text-mist" role="status">
          {status === "opened" &&
            "Your email app should now open with your enquiry filled in. Press send there to reach us."}
          {status === "unavailable" && "Sorry, our enquiry inbox isn't connected yet. Please try again soon."}
          {status === "idle" && "Opens your email app with everything filled in, ready to send."}
        </p>
      </div>
    </form>
  );
}
