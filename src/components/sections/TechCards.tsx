"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { cx } from "../ui";

export type TechCard = { title: string; icon: ReactNode; art: ReactNode; body: ReactNode };

/**
 * Tall dark product cards with a "+" that slides the details up over the picture, as in
 * geckorobotics.com's product tiles. On hover the details also show on desktop.
 */
export function TechCards({ cards }: { cards: TechCard[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="mt-16 grid gap-4 md:grid-cols-3">
      {cards.map((card, i) => {
        const on = open === i;
        const id = `tech-card-${i}`;
        return (
          <article
            key={card.title}
            data-reveal=""
            style={{ "--delay": `${i * 110}ms` } as CSSProperties}
            className="group relative isolate flex aspect-[4/5] flex-col overflow-hidden border border-line bg-panel"
          >
            <div className="absolute inset-0 -z-10 transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]">
              {card.art}
            </div>
            <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="mt-auto flex items-center gap-3 p-6">
              <span className="grid size-10 place-items-center border border-white/25 text-volt [&_svg]:size-5 [&_svg]:fill-none [&_svg]:stroke-current [&_svg]:stroke-[1.8]">
                {card.icon}
              </span>
              <h3 className="font-mono text-[13px] font-medium tracking-[0.14em] uppercase">
                {card.title}
              </h3>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={id}
                aria-label={`${on ? "Hide" : "Show"} details: ${card.title}`}
                onClick={() => setOpen(on ? null : i)}
                className="relative z-20 ml-auto grid size-11 flex-none place-items-center bg-[#f2eee6] text-[#0c0a08] transition-transform duration-300 hover:scale-105"
              >
                <svg
                  viewBox="0 0 16 16"
                  className={cx("size-4 transition-transform duration-300", on && "rotate-45")}
                  aria-hidden="true"
                >
                  <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </button>
            </div>
            <div
              id={id}
              className={cx(
                "absolute inset-0 z-10 flex flex-col justify-end bg-[#0c0a08]/85 p-6 pb-24 backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(.2,.7,.2,1)]",
                on ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0",
              )}
            >
              {card.body}
            </div>
          </article>
        );
      })}
    </div>
  );
}
