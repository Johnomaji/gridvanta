import { cx } from "./ui";

/**
 * The Gridvanta mark: a hexagonal G, a grid cell whose open arm ends at an ember fault node that
 * pulses like a radar ping.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cx("size-[30px] flex-none", className)}>
      <path
        d="M27.7 9.25 16 2.5 4.3 9.25v13.5L16 29.5l11.7-6.75V16H17"
        fill="none"
        stroke="#E9B824"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        className="origin-center animate-ping-soft [transform-box:fill-box]"
        cx="16.5"
        cy="16"
        r="3.4"
        fill="none"
        stroke="#E5673F"
        strokeWidth="1.2"
      />
      <circle cx="16.5" cy="16" r="2.2" fill="#E5673F" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cx(
        "flex items-center gap-2.5 font-display text-[15px] tracking-[0.06em] uppercase",
        className,
      )}
    >
      <LogoMark />
      Gridvanta
    </span>
  );
}
