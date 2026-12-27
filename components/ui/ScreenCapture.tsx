import Image from "next/image";

import { cx } from "@/lib/cx";

type ScreenCaptureProps = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** the rendered width at each breakpoint, so the browser fetches the right size */
  sizes: string;
  /** "dark" for captures on charcoal */
  tone?: "light" | "dark";
  className?: string;
};

/** a real product screen in a hairline frame; flat, no device chrome and no shadow */
export function ScreenCapture({ src, width, height, alt, sizes, tone = "light", className }: ScreenCaptureProps) {
  return (
    <Image
      src={src}
      width={width}
      height={height}
      alt={alt}
      sizes={sizes}
      className={cx(
        "h-auto w-full rounded-md border",
        tone === "dark" ? "border-rule-dark" : "border-rule-light",
        className,
      )}
    />
  );
}
