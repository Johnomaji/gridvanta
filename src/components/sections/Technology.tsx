import type { CSSProperties } from "react";
import { PriorityArt, TwinArt, VisionArt } from "../TechArt";
import { Chip, Container, Eyebrow, Heading, Lead, reveal } from "../ui";
import { TechCards } from "./TechCards";

const cards = [
  {
    title: "Vision Engine",
    icon: (
      <svg viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="3" />
        <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
      </svg>
    ),
    art: <VisionArt />,
    body: (
      <>
        <p className="text-[16px] leading-[1.55] text-white/85">
          GPU-trained detectors read visual and thermal imagery to find cracked insulators,
          corrosion, hot joints, leaning poles and vegetation encroachment.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Chip tone="v">Visual</Chip>
          <Chip tone="e">Thermal</Chip>
          <Chip>Edge-ready</Chip>
        </div>
      </>
    ),
  },
  {
    title: "Priority Layer",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M4 6h16M4 12h10M4 18h5" />
      </svg>
    ),
    art: <PriorityArt />,
    body: (
      <>
        <p className="text-[16px] leading-[1.55] text-white/85">
          Each finding gets a location, a severity score and a recommended action. Repeat flights
          are compared, so assets that are getting worse rise to the top.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Chip tone="v">Severity</Chip>
          <Chip tone="g">Trend tracking</Chip>
        </div>
      </>
    ),
  },
  {
    title: "Twin & VR Trainer",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M12 3 3 8v8l9 5 9-5V8z" />
        <path d="M3 8l9 5 9-5M12 13v8" />
      </svg>
    ),
    art: <TwinArt />,
    body: (
      <>
        <p className="text-[16px] leading-[1.55] text-white/85">
          Real customer footage becomes a 3D site model and a VR trainer, so new inspectors practise
          spotting defects without climbing a single tower.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Chip>Digital twin</Chip>
          <Chip>VR</Chip>
          <Chip>AR viewer</Chip>
        </div>
      </>
    ),
  },
];

const stages = [
  ["Capture", "RGB + radiometric thermal, GNSS/IMU"],
  ["Ingest", "Quality checks, de-duplication"],
  ["Register", "Photogrammetry, asset-ID match"],
  ["Detect", "Tiled multi-model inference"],
  ["Fuse", "Visual + thermal evidence"],
  ["Score", "Calibrated severity 0–1"],
  ["Deliver", "Dashboard, API, VR twin"],
];

const details = [
  [
    "Perception",
    "Detection and segmentation models run over tiled high-resolution frames, so a hairline insulator crack isn’t lost to downscaling. Separate model heads handle RGB and thermal inputs.",
  ],
  [
    "Thermal analytics",
    "Radiometric readings are normalised for ambient temperature, emissivity and load, so a joint is judged by its temperature rise over comparable components, not a raw number.",
  ],
  [
    "Registration & change detection",
    "Photogrammetry and GNSS/IMU metadata place each finding on a specific asset. Image registration compares every re-flight like-for-like to measure growth or degradation.",
  ],
  [
    "Severity scoring",
    "Defect class, size, asset criticality, thermal delta and trend combine into a calibrated 0–1 score, with evidence crops attached so engineers can see why.",
  ],
  [
    "Edge & offline",
    "Compressed, quantised models triage on the drone or a ground unit, so urgent faults surface in the field without connectivity. Full analysis syncs later.",
  ],
  [
    "Learning loop",
    "Inspector confirmations and corrections return as labels. Active learning targets the images the model is least sure about, tuning accuracy to each customer’s assets.",
  ],
];

export function Technology() {
  return (
    <section id="technology" className="night py-24 md:py-36">
      <Container>
        <div className="mx-auto max-w-[900px] text-center" {...reveal()}>
          <Eyebrow>02 — Technology</Eyebrow>
          <Heading>The intelligence behind every flight</Heading>
          <Lead className="mx-auto">
            Three systems work together so inspection teams review dozens of findings, not thousands
            of photos.
          </Lead>
        </div>

        <TechCards cards={cards} />

        <div className="mt-28 md:mt-40" {...reveal()}>
          <h3 className="font-display text-[clamp(22px,2.4vw,34px)] tracking-[-0.02em]">
            Under the hood: the processing pipeline
          </h3>
          <div className="relative mt-10">
            <div
              aria-hidden="true"
              className="absolute top-1/2 right-[7%] left-[7%] hidden h-px bg-line lg:block"
            >
              <span className="pipe-flow absolute -top-[3px] size-[7px] rounded-full bg-volt shadow-[0_0_14px_4px_rgb(233_184_36/0.5)]" />
            </div>
            <ol className="relative grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              {stages.map(([name, text], i) => (
                <li
                  key={name}
                  style={{ "--i": i } as CSSProperties}
                  className="pipe-node rounded-2xl border border-line bg-panel px-4 py-5 text-[14px] leading-[1.45] text-mut"
                >
                  <b className="mb-2 block font-mono text-[11px] font-medium tracking-[0.14em] text-acc uppercase">
                    {name}
                  </b>
                  {text}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-20 grid border-t border-line sm:grid-cols-2 lg:grid-cols-3">
          {details.map(([title, text], i) => (
            <div
              key={title}
              {...reveal((i % 3) * 90)}
              className="border-b border-line py-10 sm:pr-10 lg:[&:nth-child(3n+2)]:px-10 lg:[&:nth-child(3n+3)]:pl-10 lg:[&:nth-child(3n+2)]:border-x"
            >
              <p className="mb-4 font-mono text-[12px] text-volt">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="font-display text-[19px] tracking-[-0.01em]">{title}</h3>
              <p className="mt-3 text-mut">{text}</p>
            </div>
          ))}
        </div>

        <div
          {...reveal()}
          className="mt-16 grid gap-8 rounded-[28px] border border-line bg-[radial-gradient(80%_120%_at_100%_0%,rgb(233_184_36/0.14),transparent_60%)] bg-panel p-8 md:grid-cols-[1fr_1.2fr] md:p-12"
        >
          <div>
            <h3 className="font-display text-[clamp(22px,2.4vw,34px)] tracking-[-0.02em]">
              How we measure it
            </h3>
            <div className="mt-6 flex flex-wrap gap-2">
              <Chip tone="v">Recall on high-severity faults</Chip>
              <Chip tone="v">False alarms per 100 km</Chip>
              <Chip tone="v">Time to triage</Chip>
              <Chip tone="v">Agreement with inspectors</Chip>
            </div>
          </div>
          <p className="self-end text-[18px] leading-[1.55] text-mut">
            Targets are set and validated per customer on a held-out inspection set during pilots.
            Results export as GeoJSON and REST API, with customer-held data and EAM/CMMS
            integration.
          </p>
        </div>
      </Container>
    </section>
  );
}
