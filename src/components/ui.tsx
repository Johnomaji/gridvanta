import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { twMerge } from "tailwind-merge";

export function cx(...classes: (string | false | null | undefined)[]) {
  return twMerge(classes.filter(Boolean).join(" "));
}

export function Container({ className, ...props }: ComponentProps<"div">) {
  return (
    <div className={cx("mx-auto w-full max-w-[1440px] px-5 md:px-10", className)} {...props} />
  );
}

/** Fade-up on scroll. `delay` staggers items in a row. */
export function reveal(delay = 0): { "data-reveal": ""; style?: CSSProperties } {
  return delay
    ? { "data-reveal": "", style: { "--delay": `${delay}ms` } as CSSProperties }
    : { "data-reveal": "" };
}

/** Small uppercase mono label with a square bullet, as on geckorobotics.com. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cx(
        "mb-6 flex items-center gap-3 font-mono text-[12px] font-medium tracking-[0.16em] text-text uppercase",
        className,
      )}
    >
      <span aria-hidden="true" className="size-[7px] flex-none bg-volt" />
      {children}
    </p>
  );
}

export function Heading({ className, ...props }: ComponentProps<"h2">) {
  return (
    <h2
      className={cx(
        "font-display text-[clamp(36px,5.2vw,80px)] leading-[0.95] tracking-[-0.03em] text-balance",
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
        "mt-6 max-w-[56ch] text-[clamp(16px,1.2vw,18px)] leading-[1.55] text-mut",
        className,
      )}
      {...props}
    />
  );
}

/**
 * Gecko's section opener: a very large centred heading, then a ruled band with a mono label on
 * the left, the lead in the middle and an outlined button on the right.
 */
export function Statement({
  eyebrow,
  title,
  lead,
  action,
  className,
}: {
  eyebrow: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  action?: { href: string; label: string };
  className?: string;
}) {
  if (!lead && !action) {
    return (
      <div className={cx("text-center", className)} {...reveal()}>
        <Eyebrow className="justify-center">{eyebrow}</Eyebrow>
        <h2 className="mx-auto max-w-[14ch] px-5 font-display text-[clamp(44px,8vw,116px)] leading-[0.9] tracking-[-0.035em] text-balance">
          {title}
        </h2>
      </div>
    );
  }
  return (
    <div className={className}>
      <h2
        {...reveal()}
        className="mx-auto max-w-[14ch] px-5 text-center font-display text-[clamp(44px,8vw,116px)] leading-[0.9] tracking-[-0.035em] text-balance"
      >
        {title}
      </h2>
      <div
        {...reveal(120)}
        className="mt-14 grid border-y border-line md:mt-20 md:grid-cols-[1fr_2fr_1fr]"
      >
        <div className="px-5 py-6 md:border-r md:border-line md:px-8 md:py-9">
          <Eyebrow className="mb-0">{eyebrow}</Eyebrow>
        </div>
        <div className="px-5 pb-6 md:px-10 md:py-9">
          {lead && <p className="max-w-[52ch] text-[17px] leading-[1.55] text-mut">{lead}</p>}
        </div>
        <div className="flex items-center px-5 pb-8 md:justify-end md:border-l md:border-line md:px-8 md:py-9">
          {action && (
            <Button href={action.href} variant="ghost">
              {action.label}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

const tones = {
  default: "border-line text-mut",
  v: "border-[color-mix(in_srgb,var(--volt)_55%,var(--line))] text-text",
  e: "border-[color-mix(in_srgb,var(--ember)_55%,var(--line))] text-text",
  g: "border-[color-mix(in_srgb,var(--geo)_55%,var(--line))] text-text",
};

const dots = { default: "bg-mut", v: "bg-volt", e: "bg-ember", g: "bg-geo" };

/** Square mono tag with a coloured marker. */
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
        "inline-flex items-center gap-2 border px-3 py-2 font-mono text-[11px] leading-none tracking-[0.14em] uppercase",
        tones[tone],
        className,
      )}
    >
      <span aria-hidden="true" className={cx("size-[5px] flex-none", dots[tone])} />
      {children}
    </span>
  );
}

const buttons = {
  primary: "border-volt bg-volt text-ink hover:border-[#f5c93a] hover:bg-[#f5c93a]",
  light: "border-[#f2eee6] bg-[#f2eee6] text-[#0c0a08] hover:bg-white",
  ghost: "border-current/60 hover:border-current hover:bg-current/[0.06]",
};

/** Square mono button / link, as on geckorobotics.com. */
export function Button({
  variant = "primary",
  className,
  ...props
}: ComponentProps<"a"> & { variant?: keyof typeof buttons }) {
  return (
    <a
      className={cx(
        "inline-flex min-h-13 items-center justify-center gap-2 border px-7 font-mono text-[12px] font-medium tracking-[0.16em] uppercase transition-colors duration-200",
        buttons[variant],
        className,
      )}
      {...props}
    />
  );
}
