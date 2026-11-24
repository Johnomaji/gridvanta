"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** A sideways row of cards with Previous and Next buttons, as in skydio.com's stories. */
export function TeamCarousel({ children }: { children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () =>
      setEdge({
        start: el.scrollLeft < 8,
        end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8,
      });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (el && card) el.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: "smooth" });
  };

  const btn =
    "grid size-12 place-items-center rounded-full border border-line transition-colors hover:border-text disabled:opacity-35 disabled:hover:border-line";

  return (
    <>
      <div className="mt-10 flex justify-end gap-2">
        <button
          type="button"
          className={btn}
          onClick={() => go(-1)}
          disabled={edge.start}
          aria-label="Previous"
        >
          <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
            <path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        </button>
        <button
          type="button"
          className={btn}
          onClick={() => go(1)}
          disabled={edge.end}
          aria-label="Next"
        >
          <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
            <path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        </button>
      </div>
      <div
        ref={track}
        className="mt-6 -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 [scrollbar-width:none] md:-mx-10 md:scroll-px-10 md:px-10 [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>
    </>
  );
}
