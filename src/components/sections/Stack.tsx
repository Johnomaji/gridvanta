import { Chip, Container, Eyebrow, Heading, Lead, reveal } from "../ui";

const rows = [
  ["Real-footage defect scenarios", "CRACKS · CORROSION"],
  ["Spot-the-fault scoring", "SCORED"],
  ["Tower and substation walk-through", "3D / AR"],
  ["Onboarding without climbing", "SAFER"],
];

export function Stack() {
  return (
    <section id="stack" className="py-24 md:py-36">
      <Container className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div {...reveal()}>
          <Eyebrow>05 — Built for GPUs</Eyebrow>
          <Heading>Designed for accelerated computing</Heading>
          <Lead>
            Gridvanta’s architecture is GPU-first: models are trained on GPUs and deployed to edge
            devices on or near the drone, so faults are found in the field.
          </Lead>
          <div className="mt-8 flex flex-wrap gap-2">
            <Chip tone="v">GPU model training</Chip>
            <Chip tone="v">Optimised inference</Chip>
            <Chip tone="v">Edge deployment</Chip>
            <Chip>Vision pipelines</Chip>
            <Chip>3D digital twins</Chip>
          </div>
          <p className="mt-6 text-[14px] text-mut">
            Target architecture, to be validated in pilots.
          </p>
        </div>

        <div
          {...reveal(140)}
          className="night relative isolate overflow-hidden rounded-[28px] border border-line p-8 md:p-12"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 400 300"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 -z-10 size-full opacity-60"
          >
            <defs>
              <radialGradient id="vr-glow" cx=".85" cy=".1" r=".9">
                <stop offset="0" stopColor="#4CC38A" stopOpacity=".28" />
                <stop offset="1" stopColor="#4CC38A" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="400" height="300" fill="url(#vr-glow)" />
            <g stroke="#4CC38A" strokeOpacity=".16">
              {Array.from({ length: 14 }, (_, i) => (
                <line key={`h${i}`} x1="0" x2="400" y1={i * 22} y2={i * 22} />
              ))}
              {Array.from({ length: 20 }, (_, i) => (
                <line key={`v${i}`} y1="0" y2="300" x1={i * 22} x2={i * 22} />
              ))}
            </g>
          </svg>
          <div className="mb-10 flex items-center justify-between gap-4">
            <h3 className="font-display text-[clamp(22px,2.2vw,30px)] tracking-[-0.02em]">
              VR inspector trainer
            </h3>
            <svg viewBox="0 0 92 44" className="w-20 flex-none" aria-hidden="true">
              <rect
                x="1"
                y="1"
                width="90"
                height="42"
                rx="18"
                fill="none"
                stroke="#4CC38A"
                strokeWidth="2"
              />
              <circle cx="28" cy="22" r="9" fill="none" stroke="#4CC38A" strokeWidth="2" />
              <circle cx="64" cy="22" r="9" fill="none" stroke="#4CC38A" strokeWidth="2" />
            </svg>
          </div>
          {rows.map(([label, tag]) => (
            <div
              key={label}
              className="flex items-center justify-between gap-4 border-t border-line py-4"
            >
              <span>{label}</span>
              <span className="text-right font-mono text-[12px] tracking-[0.08em] text-acc">
                {tag}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
