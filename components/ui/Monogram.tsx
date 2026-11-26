import { cx } from "@/lib/cx";

type MonogramProps = {
  className?: string;
  /** Accessible name. Omit for decorative use. */
  title?: string;
  /** Run the one-time "strokes join" entrance. */
  animated?: boolean;
};

const path = "[transform-box:fill-box]";

/**
 * The Connected R: three strokes (bowl, diagonal, stem).
 * Interim vector traced from the approved concept
 * (assets/logo/ropely-logo-concept-01-selected.png); replace the paths
 * with the production master once it exists.
 */
export function Monogram({ className, title, animated = false }: MonogramProps) {
  const decorative = !title;
  // the three strokes start slightly apart along their own axes and join once
  const motion = (name: string) => animated && cx(name, "motion-reduce:animate-none");

  return (
    <svg
      className={cx("block overflow-visible text-violet", className)}
      viewBox="0 0 268 290"
      role={decorative ? undefined : "img"}
      aria-hidden={decorative ? true : undefined}
      aria-label={title}
      focusable="false"
    >
      <g fill="currentColor">
        <path
          className={cx(path, motion("animate-join-bowl"))}
          d="M3 5C3 2 5 0 9 0H175C226 0 268 45 268 100C268 145 232 182 188 190L127 134H170C191 134 207 120 207 100C207 78 190 60 170 60H70C63 60 58 58 53 53Z"
        />
        <path
          className={cx(path, motion("animate-join-diagonal"))}
          d="M0 60L255 290H168C164 290 161 289 158 286L8 148C3 143 0 137 0 130Z"
        />
        <path className={cx(path, motion("animate-join-stem"))} d="M0 170L52 218C61 227 65 236 65 246V290H0Z" />
      </g>
    </svg>
  );
}
