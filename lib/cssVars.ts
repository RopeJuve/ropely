import type { CSSProperties } from "react";

/**
 * Typed inline CSS custom properties: style={cssVars({ "--count": 4 })}.
 * The one sanctioned cast for custom properties, so components never need `as CSSProperties`.
 */
export function cssVars(vars: Record<`--${string}`, string | number>): CSSProperties {
  return vars as CSSProperties;
}
