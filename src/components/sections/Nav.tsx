"use client";

import { useEffect, useState } from "react";
import { Logo } from "../Logo";
import { navLinks } from "../navLinks";
import { ThemeToggle } from "../ThemeToggle";
import { cx } from "../ui";

/** Floating dark pill, as on skydio.com. It tightens once the page scrolls. */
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
    <header className="night fixed inset-x-0 top-0 z-50 bg-transparent! px-3 pt-3 md:px-6 md:pt-5">
      <div
        className={cx(
          "mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-4 rounded-full border border-white/10 pr-2 pl-5 backdrop-blur-xl transition-all duration-500 md:pl-6",
          scrolled || open ? "bg-[#0b100e]/88 shadow-2xl shadow-black/30" : "bg-[#0b100e]/45",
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
              className="rounded-full px-3.5 py-2 text-[15px] text-white/75 transition-colors hover:bg-white/8 hover:text-white"
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1.5">
          <ThemeToggle className="text-white hover:bg-white/10" />
          <a
            href={`${base}#contact`}
            className="hidden min-h-12 items-center rounded-full bg-white px-5 text-[15px] font-semibold text-[#0d1210] transition-colors hover:bg-volt sm:inline-flex"
          >
            Request a pilot ↗
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
            className="grid size-12 place-items-center rounded-full text-white hover:bg-white/10 lg:hidden"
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
        className="mx-auto mt-2 max-w-[1360px] rounded-[28px] border border-white/10 bg-[#0b100e]/95 p-3 backdrop-blur-xl lg:hidden"
      >
        <nav aria-label="Mobile" className="grid">
          {navLinks.map(([label, id]) => (
            <a
              key={id}
              href={`${base}#${id}`}
              onClick={() => setOpen(false)}
              className="rounded-2xl px-4 py-3.5 font-display text-[20px] text-white hover:bg-white/8"
            >
              {label}
            </a>
          ))}
          <a
            href={`${base}#contact`}
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex min-h-12 items-center justify-center rounded-full bg-volt px-5 font-semibold text-ink sm:hidden"
          >
            Request a pilot ↗
          </a>
        </nav>
      </div>
    </header>
  );
}
