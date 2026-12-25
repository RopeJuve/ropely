import { Monogram } from "@/components/ui/Monogram";
import { cx } from "@/lib/cx";
import { site } from "@/lib/site";

type LogoProps = {
  /** "small" is the footer size */
  size?: "default" | "small";
  className?: string;
};

/** the R monogram with the "ropely" wordmark, announced once as the company name */
export function Logo({ size = "default", className }: LogoProps) {
  return (
    <span className={cx("inline-flex items-center gap-2.5", className)} role="img" aria-label={site.name}>
      <Monogram className={cx("w-auto rejoin", size === "small" ? "h-6" : "h-7")} />
      <span className="font-display text-2xl leading-none font-bold tracking-[-0.03em]" aria-hidden="true">
        ropely
      </span>
    </span>
  );
}
