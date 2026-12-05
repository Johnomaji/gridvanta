import Link from "next/link";
import { LogoMark } from "../Logo";
import { Container } from "../ui";
import { navLinks } from "../navLinks";

export function Footer({ base = "" }: { base?: string }) {
  return (
    <footer className="night overflow-hidden pt-20">
      <Container>
        <div className="flex flex-wrap items-start justify-between gap-10 border-b border-line pb-14">
          <LogoMark className="size-12" />
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-14 gap-y-3 sm:grid-cols-4">
            {navLinks.map(([label, id]) => (
              <a
                key={id}
                href={`${base}#${id}`}
                className="inline-block py-1 font-mono text-[12px] tracking-[0.16em] text-mut uppercase transition-colors hover:text-text"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
        <p
          aria-hidden="true"
          className="mt-10 font-display text-[clamp(44px,10.4vw,150px)] leading-[0.8] tracking-[-0.04em] whitespace-nowrap text-transparent [-webkit-text-stroke:1px_rgb(242_238_230/0.25)]"
        >
          GRIDVANTA
        </p>
        <div className="flex flex-wrap justify-between gap-4 border-t border-line py-8 font-mono text-[11px] tracking-[0.14em] text-mut uppercase">
          <span>© 2026 Gridvanta. All rights reserved.</span>
          <span>
            <Link
              href="/design-system"
              className="inline-block py-1 underline-offset-4 hover:text-text hover:underline"
            >
              Design system
            </Link>
          </span>
        </div>
      </Container>
    </footer>
  );
}
