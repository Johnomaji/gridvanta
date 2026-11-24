"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cx } from "../ui";

export type Solution = { title: string; text: string; points: string[]; art: ReactNode };

const STEP = 7000;

/**
 * Asset tabs that advance on their own, with a progress line under the current tab (as in
 * skydio.com's software tabs). They stop once the visitor picks one, or when off screen.
 */
export function SolutionTabs({ items }: { items: Solution[] }) {
  const [current, setCurrent] = useState(0);
  const [auto, setAuto] = useState(true);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = auto && visible;
  useEffect(() => {
    if (!running || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setCurrent((c) => (c + 1) % items.length), STEP);
    return () => clearTimeout(timer);
  }, [running, current, items.length]);

  return (
    <div ref={ref} className="mt-14">
      <div role="tablist" aria-label="Asset types" className="grid gap-2 sm:grid-cols-3">
        {items.map((item, i) => (
          <button
            key={item.title}
            role="tab"
            id={`sol-tab-${i}`}
            aria-selected={i === current}
            aria-controls={`sol-panel-${i}`}
            onClick={() => {
              setCurrent(i);
              setAuto(false);
            }}
            className={cx(
              "relative overflow-hidden rounded-2xl border px-5 py-4 text-left font-display text-[15px] tracking-[-0.01em] transition-colors",
              i === current
                ? "border-text bg-text text-bg"
                : "border-line text-mut hover:text-text",
            )}
          >
            {item.title}
            {i === current && running && (
              <span
                key={current}
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-volt motion-safe:animate-[tab-progress_7s_linear]"
              />
            )}
          </button>
        ))}
      </div>
      <div className="mt-4 grid">
        {items.map((item, i) => {
          const on = i === current;
          return (
            <div
              key={item.title}
              id={`sol-panel-${i}`}
              role="tabpanel"
              aria-labelledby={`sol-tab-${i}`}
              inert={!on}
              className={cx(
                "night col-start-1 row-start-1 grid overflow-hidden rounded-[28px] transition-opacity duration-500 md:grid-cols-[0.9fr_1.1fr]",
                on ? "opacity-100" : "pointer-events-none opacity-0",
              )}
            >
              <div className="flex flex-col justify-end p-8 md:p-12">
                <h3 className="font-display text-[clamp(24px,2.6vw,38px)] leading-[1.1] tracking-[-0.02em]">
                  {item.title}
                </h3>
                <p className="mt-4 text-[18px] text-mut">{item.text}</p>
                <ul className="mt-8 grid gap-3">
                  {item.points.map((p) => (
                    <li key={p} className="flex items-center gap-3 border-t border-line pt-3">
                      <span aria-hidden="true" className="size-2 flex-none rounded-full bg-volt" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div
                className={cx(
                  "min-h-[280px] transition-transform duration-[1.2s]",
                  on ? "scale-100" : "scale-105",
                )}
              >
                {item.art}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
