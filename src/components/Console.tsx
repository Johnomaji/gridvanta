"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cx } from "./ui";

/**
 * The simulated inspection from the original page: the drone flies spans 12–14, the models flag
 * four faults, and when the mission ends they rank themselves by severity. Thermal and Compare
 * switch the view; any finding opens its evidence, trend and a work-order button.
 */

type Finding = {
  n: string;
  l: string;
  s: number;
  x: number;
  t: string;
  u: string;
  v: number[];
  a: string;
  c: number;
  i: string;
};

const D: Finding[] = [
  {
    n: "Cracked insulator",
    l: "Tower 12 · upper arm",
    s: 0.64,
    x: 150,
    t: "Crack length index",
    u: "",
    v: [0.2, 0.4, 0.64],
    a: "Plan replacement at the next outage window and re-fly in 30 days.",
    c: 0.93,
    i: '<rect width="120" height="76" fill="#101A15"/><g fill="#7F8F85"><rect x="42" y="6" width="36" height="10" rx="5"/><rect x="42" y="20" width="36" height="10" rx="5"/><rect x="42" y="34" width="36" height="10" rx="5"/><rect x="42" y="48" width="36" height="10" rx="5"/></g><path d="M58 22l-5 6 6 4-4 8" fill="none" stroke="#E5673F" stroke-width="2" stroke-linecap="round"/><rect x="38" y="16" width="44" height="30" rx="4" fill="none" stroke="#E5673F" stroke-dasharray="3 3"/>',
  },
  {
    n: "Hot joint (thermal)",
    l: "Tower 13 · lower arm",
    s: 0.88,
    x: 274,
    t: "Temperature rise vs neighbours",
    u: " °C",
    v: [9, 19, 34],
    a: "Inspect connector torque and load within 7 days.",
    c: 0.96,
    i: '<rect width="120" height="76" fill="#2A1511"/><path d="M0 38H120" stroke="#8A6A5A" stroke-width="5"/><circle cx="60" cy="38" r="30" fill="#E5673F" opacity=".25"/><circle cx="60" cy="38" r="19" fill="#E5673F" opacity=".45"/><circle cx="60" cy="38" r="9" fill="#E9B824"/><text x="60" y="72" text-anchor="middle" font-size="9" fill="#fff" font-family="monospace">+34 °C</text>',
  },
  {
    n: "Vegetation encroachment",
    l: "Span 13–14 · mid-span",
    s: 0.52,
    x: 395,
    t: "Clearance to conductor",
    u: " m",
    v: [3.1, 2.2, 1.2],
    a: "Schedule trimming before clearance falls below your policy limit.",
    c: 0.89,
    i: '<rect width="120" height="76" fill="#101A15"/><path d="M0 12H120" stroke="#9DB0A3" stroke-width="2"/><circle cx="60" cy="64" r="30" fill="#2F5B3F"/><path d="M60 13V34M55 17l5-4 5 4M55 30l5 4 5-4" fill="none" stroke="#E9B824"/><text x="68" y="27" font-size="9" fill="#E9B824" font-family="monospace">1.2 m</text>',
  },
  {
    n: "Corrosion on tower base",
    l: "Tower 14 · leg A",
    s: 0.31,
    x: 490,
    t: "Corroded area index",
    u: "",
    v: [0.1, 0.18, 0.31],
    a: "Monitor and treat at the next maintenance visit.",
    c: 0.81,
    i: '<rect width="120" height="76" fill="#101A15"/><rect x="14" y="26" width="92" height="24" rx="3" fill="#7F8F85"/><g fill="#B5532E" opacity=".85"><ellipse cx="38" cy="38" rx="12" ry="7"/><ellipse cx="76" cy="34" rx="8" ry="5"/><ellipse cx="90" cy="44" rx="9" ry="4"/></g>',
  },
];

const FLIGHT = 6000;
const FINISH = 6400;
/** When each finding appears, in ms after take-off (as in the original). */
const appearAt = D.map((f) => Math.round(((f.x - 20) / 560) * FLIGHT) + 250);
const TOP = D.reduce((best, f, i) => (f.s > D[best].s ? i : best), 0);

function level(s: number): ["e" | "v" | "g", string] {
  return s >= 0.7 ? ["e", "High"] : s >= 0.4 ? ["v", "Medium"] : ["g", "Low"];
}

const levelClass = {
  e: "border-[color-mix(in_srgb,var(--ember)_45%,var(--line))] text-ember",
  v: "border-[color-mix(in_srgb,var(--volt)_45%,var(--line))] text-acc",
  g: "border-[color-mix(in_srgb,var(--geo)_45%,var(--line))] text-geo",
};

const fmt = (n: number) => n.toLocaleString("en-US");

export function Console() {
  // null: not started yet. Otherwise the time since take-off, in ms.
  const [elapsed, setElapsed] = useState<number | null>(null);
  const [cur, setCur] = useState(-1);
  const [wo, setWo] = useState<Record<number, true>>({});
  const [mode, setMode] = useState<"v" | "t" | "c">("v");
  const raf = useRef(0);
  const box = useRef<HTMLDivElement>(null);

  const run = useCallback(() => {
    cancelAnimationFrame(raf.current);
    setCur(-1);
    setWo({});
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setElapsed(FINISH);
      setCur(TOP);
      return;
    }
    const t0 = performance.now();
    setElapsed(0);
    const tick = (now: number) => {
      const e = now - t0;
      if (e >= FINISH) {
        setElapsed(FINISH);
        setCur(TOP);
        return;
      }
      setElapsed(e);
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  }, []);

  // The mission starts when the console scrolls into view.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e], o) => {
        if (e.isIntersecting) {
          o.disconnect();
          run();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf.current);
    };
  }, [run]);

  const started = elapsed !== null;
  const done = elapsed === FINISH;
  const p = started ? Math.min(1, elapsed / FLIGHT) : 0;
  const found = started ? D.map((_, i) => i).filter((i) => elapsed >= appearAt[i]) : [];
  const order = done ? found.slice().sort((a, b) => D[b].s - D[a].s) : found;
  const droneX = 20 + 560 * p;

  const status = !started
    ? "Ready"
    : done
      ? "Mission complete · ranked by severity"
      : "Mission in progress · drone en route";

  const f = cur >= 0 ? D[cur] : null;

  return (
    <div
      ref={box}
      className="night overflow-hidden rounded-[28px] border border-line shadow-[0_40px_120px_-40px_rgb(0_0_0/0.6)]"
    >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-line bg-bg2 px-5 py-3.5">
        <span aria-hidden="true" className="flex gap-1.5">
          <i className="size-2.5 rounded-full bg-[#E5673F]" />
          <i className="size-2.5 rounded-full bg-[#E9B824]" />
          <i className="size-2.5 rounded-full bg-[#4CC38A]" />
        </span>
        <span className="font-mono text-[12px] text-mut">
          Gridvanta · Mission LN-07 · Spans 12–14
        </span>
        <span className="ml-auto flex flex-wrap gap-1.5">
          {(
            [
              ["v", "Visual"],
              ["t", "Thermal"],
              ["c", "Compare"],
            ] as const
          ).map(([m, label]) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => setMode(m)}
              className={cx(
                "min-h-9 rounded-full border px-3.5 font-mono text-[12px] transition-colors",
                mode === m
                  ? "border-volt bg-volt text-ink"
                  : "border-line text-mut hover:text-text",
              )}
            >
              {label}
            </button>
          ))}
          <button
            type="button"
            onClick={run}
            className="min-h-9 rounded-full border border-line px-3.5 font-mono text-[12px] text-mut transition-colors hover:text-text"
          >
            ↻ Replay
          </button>
        </span>
      </div>

      <div className="h-[3px] bg-line" aria-hidden="true">
        <i className="block h-full bg-volt" style={{ width: `${(done ? 1 : p) * 100}%` }} />
      </div>

      <div className="grid grid-cols-2 border-b border-line md:grid-cols-4">
        {[
          ["Images captured", fmt(Math.round(2418 * (done ? 1 : p)))],
          ["Frames screened", fmt(Math.round(2418 * Math.max(0, (done ? 1 : p) - 0.06)))],
          ["Findings", String(found.length)],
          ["Needs action", String(found.filter((i) => D[i].s >= 0.7).length)],
        ].map(([label, value], i) => (
          <div
            key={label}
            className={cx(
              "px-5 py-4",
              i % 2 === 1 && "border-l border-line",
              i === 2 && "md:border-l",
            )}
          >
            <small className="block font-mono text-[11px] tracking-[0.1em] text-mut uppercase">
              {label}
            </small>
            <b className="font-display text-[26px] tabular-nums">{value}</b>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1.45fr_1fr]">
        <div className={cx("gv-scene", mode === "t" && "th", mode === "c" && "cp")}>
          <svg
            viewBox="0 0 600 300"
            role="img"
            aria-label="Simulated drone inspection of three transmission towers"
          >
            <rect className="gr" y="258" width="600" height="42" />
            <g className="veg">
              <ellipse cx="50" cy="258" rx="28" ry="9" />
              <ellipse cx="215" cy="258" rx="24" ry="8" />
              <ellipse cx="560" cy="258" rx="26" ry="9" />
            </g>
            <Tower x={110} />
            <Tower x={300} />
            <Tower x={490} />
            <path
              className="t w"
              d="M144 82Q205 118 266 82M136 108Q205 142 274 108M334 82Q395 118 456 82M326 108Q395 142 464 108M76 82Q40 96 0 92M84 108Q40 124 0 120M524 82Q560 96 600 92M516 108Q560 124 600 120"
            />
            <rect x="392" y="196" width="6" height="62" fill="#4A3B2B" />
            <circle className="veg" cx="395" cy="166" r="32" />
            <g className="cpo">
              <circle cx="395" cy="172" r="24" fill="none" stroke="#E9B824" strokeDasharray="4 4" />
              <text
                x="432"
                y="152"
                fontSize="10"
                fontFamily="var(--font-roboto-mono)"
                fill="#E9B824"
              >
                JUN → NOV: +0.9 m
              </text>
            </g>
            <g className="hot">
              <circle cx="274" cy="108" r="22" fill="#E5673F" opacity=".5" />
              <circle cx="274" cy="108" r="9" fill="#E9B824" opacity=".9" />
              <circle cx="146" cy="86" r="10" fill="#E5673F" opacity=".3" />
            </g>
            {(
              [
                ["m", 134, 76, 22, 26, 134, 71, "CRACK 0.93"],
                ["h", 262, 98, 24, 22, 246, 93, "HOT JOINT +34°C"],
                ["m", 361, 130, 70, 72, 361, 213, "CLEARANCE 1.2 m"],
                ["l", 462, 232, 56, 24, 462, 228, "CORROSION 0.81"],
              ] as const
            ).map(([k, x, y, w, h, tx, ty, label], i) => (
              <g
                key={i}
                className={cx("bb", k, found.includes(i) && "on", cur === i && "sel")}
                onClick={() => found.includes(i) && setCur(i)}
              >
                <rect x={x} y={y} width={w} height={h} rx="3" />
                <text x={tx} y={ty}>
                  {label}
                </text>
              </g>
            ))}
            <g style={{ transform: `translate(${droneX}px,28px)` }}>
              <path
                d="M0 4 -26 80h52z"
                fill="#E9B824"
                opacity=".1"
                stroke="#E9B824"
                strokeOpacity=".35"
              />
              <rect x="-10" y="-4" width="20" height="8" rx="3" fill="#E9B824" />
              <path d="M-17 -7h10M7 -7h10" stroke="#E9B824" strokeWidth="2" />
            </g>
          </svg>
        </div>

        <div className="flex flex-col gap-4 border-t border-line p-5 lg:border-t-0 lg:border-l">
          <p className="font-mono text-[12px] text-mut" aria-live="polite">
            {status}
          </p>
          <div className="grid gap-2">
            {order.length ? (
              order.map((i) => {
                const [tone, label] = level(D[i].s);
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setCur(i)}
                    className={cx(
                      "flex items-center justify-between gap-3 rounded-xl border bg-bg2 px-4 py-3 text-left text-[15px] transition-colors motion-safe:animate-[panel-in_.4s_ease]",
                      i === cur ? "border-volt" : "border-line hover:border-mut",
                    )}
                  >
                    <span>
                      <span
                        className={cx(
                          "mr-1.5 inline-block rounded-full border px-2 py-0.5 font-mono text-[10px] tracking-[0.1em] uppercase",
                          levelClass[tone],
                        )}
                      >
                        {label}
                      </span>{" "}
                      {D[i].n}
                      <br />
                      <small className="font-mono text-[11px] text-mut">{D[i].l}</small>
                    </span>
                    <small className="font-mono text-[12px] text-mut">{D[i].s.toFixed(2)}</small>
                  </button>
                );
              })
            ) : (
              <p className="text-[15px] text-mut">Waiting for detections…</p>
            )}
          </div>

          <div className="border-t border-line pt-4">
            {!f ? (
              <p className="text-[15px] text-mut">
                {started
                  ? "Findings appear here as the drone flies. Select one for its evidence."
                  : "The mission starts when this panel scrolls into view."}
              </p>
            ) : (
              <div key={cur} className="motion-safe:animate-[panel-in_.35s_ease]">
                <div className="flex items-center gap-3">
                  <svg
                    className="gv-thumb"
                    viewBox="0 0 120 76"
                    aria-hidden="true"
                    dangerouslySetInnerHTML={{ __html: f.i }}
                  />
                  <div className="min-w-0 flex-1">
                    <strong>{f.n}</strong>
                    <br />
                    <small className="text-mut">
                      {f.l} · confidence {f.c.toFixed(2)}
                    </small>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
                      <i
                        className="block h-full bg-[linear-gradient(90deg,var(--geo),var(--volt),var(--ember))]"
                        style={{ width: `${Math.round(f.s * 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-[14px] text-mut">
                  {f.t}: {f.v.join(" → ")}
                  {f.u}
                </p>
                <Spark values={f.v} />
                <p className="my-2 text-[15px]">
                  <strong>Action:</strong> {f.a}
                </p>
                <button
                  type="button"
                  onClick={() => setWo((w) => ({ ...w, [cur]: true }))}
                  className="mt-1 inline-flex min-h-10 items-center rounded-full bg-volt px-4 text-[14px] font-semibold text-ink"
                >
                  {wo[cur] ? `Work order WO-10${40 + cur} created ✓` : "Create work order →"}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Spark({ values }: { values: number[] }) {
  const mn = Math.min(...values),
    mx = Math.max(...values);
  const pts = values.map((v, j) => [14 + j * 46, 34 - ((v - mn) / (mx - mn)) * 26]);
  return (
    <svg viewBox="0 0 120 50" className="block w-full max-w-[240px]" aria-hidden="true">
      <polyline
        points={pts.map((q) => q.join(",")).join(" ")}
        fill="none"
        stroke="var(--ember)"
        strokeWidth="2"
      />
      {pts.map(([x, y], j) => (
        <g key={j}>
          <circle cx={x} cy={y} r="3" fill="var(--ember)" />
          <text x={x} y="48" textAnchor="middle" fontSize="8" fill="var(--mut)">
            {["Jan", "Jun", "Nov"][j]}
          </text>
        </g>
      ))}
    </svg>
  );
}

function Tower({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 64)`}>
      <path className="t" d="M0 0 -22 190M0 0 22 190M-10 90h20M-16 140h32M-34 18h68M-26 44h52" />
      <path className="t" d="M-34 18v10M34 18v10M-26 44v10M26 44v10" />
    </g>
  );
}
