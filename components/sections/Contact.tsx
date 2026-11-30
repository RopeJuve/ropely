import { EnquiryForm } from "@/components/EnquiryForm";
import { Monogram } from "@/components/ui/Monogram";
import { enquiryPaths } from "@/content/enquiry";

/* The close: the R returns */
export function Contact() {
  return (
    <section
      id="contact"
      className="dark relative overflow-hidden bg-charcoal py-section text-off-white"
      aria-labelledby="contact-title"
    >
      {/* targets for the pricing links; the enquiry form reads the hash and adapts */}
      <span id={enquiryPaths.website.hash.slice(1)} className="absolute top-0" />
      <span id={enquiryPaths.software.hash.slice(1)} className="absolute top-0" />
      <Monogram className="absolute -bottom-42.5 -left-22.5 hidden h-140 w-auto desk:block" />
      <div className="relative container-page grid gap-12 desk:min-h-170 desk:grid-cols-12 desk:gap-x-6">
        <div className="desk:col-span-5">
          <h2
            id="contact-title"
            className="max-w-[14ch] text-[clamp(2rem,1.2rem+2.6vw,3.5rem)] leading-[1.08] tracking-[-0.03em]"
          >
            Tell us what slows your business down. We&rsquo;ll show you what to build.
          </h2>
          <p className="mt-6 max-w-[36ch] text-lg/[1.55] text-mist">
            A short message is enough. We&rsquo;ll come back with questions, an honest view on what&rsquo;s worth
            building and what it would take. Need a website quote or want to talk through a software idea? Either way,
            start here.
          </p>
        </div>
        <div className="desk:col-start-7 desk:col-end-[-1]">
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}
