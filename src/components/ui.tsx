import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { twMerge } from "tailwind-merge";

export function cx(...classes: (string | false | null | undefined)[]) {
  return twMerge(classes.filter(Boolean).join(" "));
}

export function Container({ className, ...props }: ComponentProps<"div">) {
  return (
    <div className={cx("mx-auto w-full max-w-[1360px] px-5 md:px-10", className)} {...props} />
  );
}

/** Fade-up on scroll. `delay` staggers items in a row. */
export function reveal(delay = 0): { "data-reveal": ""; style?: CSSProperties } {
  return delay
    ? { "data-reveal": "", style: { "--delay": `${delay}ms` } as CSSProperties }
    : { "data-reveal": "" };
}

/** Small uppercase mono label above section headings. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cx(
        "mb-5 font-mono text-[12px] font-medium tracking-[0.22em] text-acc uppercase",
        className,
      )}
    >
      {children}
    </p>
  );
}

export function Heading({ className, ...props }: ComponentProps<"h2">) {
  return (
    <h2
      className={cx(
        "font-display text-[clamp(30px,4.4vw,64px)] leading-[1.04] text-balance",
        className,
      )}
      {...props}
    />
  );
}

export function Lead({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      className={cx(
        "mt-6 max-w-[56ch] text-[clamp(17px,1.3vw,20px)] leading-[1.55] text-mut",
        className,
      )}
      {...props}
    />
  );
}

const tones = {
  default: "border-line text-mut",
  v: "border-[color-mix(in_srgb,var(--volt)_45%,var(--line))] text-acc",
  e: "border-[color-mix(in_srgb,var(--ember)_45%,var(--line))] text-ember",
  g: "border-[color-mix(in_srgb,var(--geo)_45%,var(--line))] text-geo",
};

export function Chip({
  tone = "default",
  className,
  children,
}: {
  tone?: keyof typeof tones;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full border px-3 py-1.5 font-mono text-[11px] leading-none tracking-[0.12em] uppercase",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

const buttons = {
  primary: "bg-volt text-ink hover:bg-[#f5c93a]",
  light: "bg-white text-[#0d1210] hover:bg-[#e9ece4]",
  ghost: "border border-current/30 hover:border-current",
};

/** Pill button / link in the Skydio manner: solid or outlined, with a small arrow. */
export function Button({
  variant = "primary",
  className,
  ...props
}: ComponentProps<"a"> & { variant?: keyof typeof buttons }) {
  return (
    <a
      className={cx(
        "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold transition-colors duration-200",
        buttons[variant],
        className,
      )}
      {...props}
    />
  );
}
