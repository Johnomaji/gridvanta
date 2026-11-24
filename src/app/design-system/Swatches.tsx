"use client";

import { useSyncExternalStore } from "react";

const C = [
  ["Basalt", "--bg", "Page background"],
  ["Basalt 2", "--bg2", "Inset surfaces"],
  ["Panel", "--panel", "Cards"],
  ["Line", "--line", "Borders"],
  ["Bone", "--text", "Primary text"],
  ["Mist", "--mut", "Secondary text"],
  ["Volt", "--volt", "Action and focus"],
  ["Ember", "--ember", "Fault and heat"],
  ["Geo", "--geo", "Healthy state"],
];

function subscribe(onChange: () => void) {
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  const mq = matchMedia("(prefers-color-scheme: dark)");
  mq.addEventListener("change", onChange);
  return () => {
    mo.disconnect();
    mq.removeEventListener("change", onChange);
  };
}

const read = () => {
  const cs = getComputedStyle(document.documentElement);
  // The minifier shortens #ffffff to #fff; show the full six digits.
  const full = (v: string) =>
    /^#[0-9a-f]{3}$/i.test(v) ? "#" + [...v.slice(1)].map((h) => h + h).join("") : v;
  return C.map((c) => full(cs.getPropertyValue(c[1]).trim()).toUpperCase()).join("|");
};

/** The palette, showing each colour's value in the current theme. */
export function Swatches() {
  const values = useSyncExternalStore(subscribe, read, () => "").split("|");
  return (
    <div className="mt-7 grid grid-cols-[repeat(auto-fill,minmax(170px,1fr))] gap-3.5">
      {C.map(([name, v, use], i) => (
        <div key={v} className="overflow-hidden rounded-xl border border-line bg-panel text-[13px]">
          <i className="block h-16" style={{ background: `var(${v})` }} />
          <p className="px-3 py-2.5 text-mut">
            <b className="block text-text">{name}</b>
            {values[i] || " "}
            <br />
            {use}
          </p>
        </div>
      ))}
    </div>
  );
}
