"use client";

import { useEffect, useState } from "react";
import { Logo } from "../Logo";
import { navLinks } from "../navLinks";
import { ThemeToggle } from "../ThemeToggle";
import { cx } from "../ui";

/** Full-width bar with mono links, as on geckorobotics.com. It turns solid once the page scrolls. */
export function Nav({ base = "" }: { base?: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="night fixed inset-x-0 top-0 z-50 bg-transparent!">
      <div
        className={cx(
          "flex h-16 items-center justify-between gap-4 border-b px-5 transition-colors duration-500 md:h-[72px] md:px-10",
          scrolled || open
            ? "border-white/12 bg-[#0c0a08]/92 backdrop-blur-xl"
            : "border-transparent bg-transparent",
        )}
      >
        <a href={`${base}#top`} aria-label="Gridvanta home" className="text-white">
          <Logo />
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {navLinks.map(([label, id]) => (
            <a
              key={id}
              href={`${base}#${id}`}
              className="px-3.5 py-2 font-mono text-[12px] tracking-[0.16em] text-[#f2eee6]/80 uppercase transition-colors hover:text-[#f2eee6]"
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1.5">
          <ThemeToggle className="text-[#f2eee6] hover:bg-white/10" />
          <a
            href={`${base}#contact`}
            className="hidden min-h-11 items-center border border-[#f2eee6]/70 px-5 font-mono text-[12px] tracking-[0.16em] text-[#f2eee6] uppercase transition-colors hover:border-volt hover:bg-volt hover:text-ink sm:inline-flex"
          >
            Request a pilot ↗
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
            className="grid size-12 place-items-center text-white hover:bg-white/10 lg:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </div>
      <div
        id="mobile-menu"
        hidden={!open}
        className="border-b border-white/12 bg-[#0c0a08]/97 px-3 pb-4 backdrop-blur-xl lg:hidden"
      >
        <nav aria-label="Mobile" className="grid">
          {navLinks.map(([label, id]) => (
            <a
              key={id}
              href={`${base}#${id}`}
              onClick={() => setOpen(false)}
              className="border-b border-white/10 px-4 py-4 font-mono text-[14px] tracking-[0.16em] text-[#f2eee6] uppercase hover:bg-white/5"
            >
              {label}
            </a>
          ))}
          <a
            href={`${base}#contact`}
            onClick={() => setOpen(false)}
            className="mt-3 inline-flex min-h-12 items-center justify-center bg-volt px-5 font-mono text-[12px] tracking-[0.16em] text-ink uppercase sm:hidden"
          >
            Request a pilot ↗
          </a>
        </nav>
      </div>
    </header>
  );
}
