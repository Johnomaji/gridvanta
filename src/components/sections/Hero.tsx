import { FilmVideo } from "../FilmVideo";
import { Chip, Container } from "../ui";

/** Full-bleed film with the headline set low on the left, as on skydio.com. */
export function Hero() {
  return (
    <section
      id="top"
      className="night relative isolate flex min-h-[100svh] items-end overflow-hidden"
    >
      <FilmVideo
        src="/video/gridvanta-inspection.mp4"
        poster="/video/gridvanta-inspection-poster.webp"
        label="A drone flies a transmission corridor while Gridvanta flags a cracked insulator, a hot joint, vegetation and corrosion, then ranks them by severity."
        className="absolute inset-0 -z-20 size-full object-cover object-[66%_50%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(7_11_9/0.9)_0%,rgb(7_11_9/0.55)_42%,transparent_70%),linear-gradient(0deg,rgb(7_11_9/0.95)_0%,rgb(7_11_9/0.2)_45%,transparent_70%)]"
      />
      <Container className="hero-in pt-40 pb-14 md:pb-20">
        <p className="mb-6 font-mono text-[12px] tracking-[0.22em] text-volt uppercase">
          AI inspection for critical energy assets
        </p>
        <h1 className="max-w-[min(12.5ch,66vw)] font-display text-[clamp(40px,6.2vw,96px)] leading-[0.98] tracking-[-0.035em] text-white">
          Find the fault{" "}
          <em className="bg-[linear-gradient(90deg,#e9b824,#e5673f,#e9b824)] bg-[length:200%_100%] bg-clip-text text-transparent not-italic motion-safe:animate-[shine_6s_linear_infinite]">
            before
          </em>{" "}
          it becomes the outage.
        </h1>
        <p className="mt-7 max-w-[54ch] text-[clamp(17px,1.4vw,21px)] leading-[1.5] text-white/78">
          Gridvanta turns drone and sensor footage of power lines, pipelines and geothermal sites
          into a ranked list of what to fix first, and trains new inspectors in VR on real defects.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a
            href="#demo"
            className="inline-flex min-h-13 items-center rounded-full bg-white px-7 text-[16px] font-semibold text-[#0d1210] transition-colors hover:bg-volt"
          >
            See the console ↗
          </a>
          <a
            href="#technology"
            className="group inline-flex min-h-13 items-center gap-3 rounded-full border border-white/35 pr-7 pl-2 text-[16px] font-semibold text-white transition-colors hover:border-white"
          >
            <span className="grid size-9 place-items-center rounded-full bg-white/12 transition-colors group-hover:bg-volt group-hover:text-ink">
              <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
                <path d="M5 3.5v9l7-4.5z" fill="currentColor" />
              </svg>
            </span>
            How it works
          </a>
        </div>
        <div className="mt-12 flex flex-wrap gap-2 border-t border-white/12 pt-6">
          <Chip tone="v">Computer vision</Chip>
          <Chip tone="e">Thermal analysis</Chip>
          <Chip tone="g">Predictive maintenance</Chip>
          <Chip className="text-white/70">VR training</Chip>
        </div>
      </Container>
    </section>
  );
}
