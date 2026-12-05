"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { cx } from "../ui";

export type ProblemCard = { title: string; text: string; art: ReactNode };

/**
 * A row of tall picture cards, as on geckorobotics.com's industries row: the chosen card widens and shows
 * its text. On phones they simply stack, all open.
 */
export function ProblemCards({ cards }: { cards: ProblemCard[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="mt-16 grid gap-3 md:flex md:h-[560px]">
      {cards.map((card, i) => {
        const on = i === active;
        return (
          <article
            key={card.title}
            onMouseEnter={() => setActive(i)}
            data-reveal=""
            style={{ "--delay": `${i * 90}ms` } as CSSProperties}
            className={cx(
              "night group relative isolate flex min-h-[420px] flex-col overflow-hidden transition-[flex-grow] duration-700 ease-[cubic-bezier(.2,.7,.2,1)] md:min-h-0 md:basis-0",
              on ? "md:grow-[2.6]" : "md:grow",
            )}
          >
            <div className="absolute inset-0 -z-10 transition-transform duration-[1.2s] group-hover:scale-[1.04]">
              {card.art}
            </div>
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
            <h3 className="m-5 self-start border border-white/40 bg-black/30 px-3 py-2 font-mono text-[12px] tracking-[0.14em] text-white uppercase backdrop-blur-md">
              <button
                type="button"
                onClick={() => setActive(i)}
                onFocus={() => setActive(i)}
                aria-expanded={on}
                className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
              >
                {card.title}
              </button>
            </h3>
            <p
              className={cx(
                "mt-auto max-w-[44ch] p-6 text-[16px] leading-[1.55] text-white/85 transition-all duration-500 md:p-7",
                on
                  ? "md:translate-y-0 md:opacity-100 md:delay-200"
                  : "md:translate-y-4 md:opacity-0",
              )}
            >
              {card.text}
            </p>
          </article>
        );
      })}
    </div>
  );
}
