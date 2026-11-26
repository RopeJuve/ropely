import { SectionHeading } from "@/components/ui/SectionHeading";
import { Workflow } from "@/components/Workflow";

/* Positioning: software, demonstrated */
export function Software() {
  return (
    <section
      id="software"
      className="dark bg-charcoal py-[clamp(80px,10vw,144px)] text-off-white"
      aria-labelledby="software-title"
    >
      <div className="container-page">
        <SectionHeading id="software-title" title={<>Some problems need more than a&nbsp;website.</>} tone="dark">
          Plenty of studios can make you a good-looking site. We also build the tools behind it: ordering, booking,
          quoting and reporting, shaped around how your team already works. Switch between the two versions below to see
          the difference.
        </SectionHeading>
        <Workflow />
      </div>
    </section>
  );
}
