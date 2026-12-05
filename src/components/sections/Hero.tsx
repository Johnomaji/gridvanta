import { FilmVideo } from "../FilmVideo";
import { Button, Chip, Container } from "../ui";

/** Full-bleed film with an uppercase headline set low on the left, as on geckorobotics.com. */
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
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(12_10_8/0.82)_0%,rgb(12_10_8/0.4)_45%,transparent_72%),linear-gradient(0deg,rgb(12_10_8/0.94)_0%,rgb(12_10_8/0.15)_50%,transparent_75%)]"
      />
      <Container className="hero-in pt-40 pb-12 md:pb-16">
        <p className="mb-7 flex items-center gap-3 font-mono text-[12px] tracking-[0.18em] text-[#f2eee6] uppercase">
          <span aria-hidden="true" className="size-[7px] bg-volt" />
          AI inspection for critical energy assets
        </p>
        <h1 className="max-w-[min(15ch,78vw)] font-display text-[clamp(40px,6vw,92px)] leading-[0.94] tracking-[-0.03em] text-[#f2eee6] uppercase">
          Find the fault <em className="text-volt not-italic">before</em> it becomes the outage.
        </h1>
        <div className="mt-10 grid gap-8 border-t border-[#f2eee6]/20 pt-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <p className="max-w-[54ch] text-[clamp(16px,1.3vw,19px)] leading-[1.55] text-[#c9c2b6]">
            Gridvanta turns drone and sensor footage of power lines, pipelines and geothermal sites
            into a ranked list of what to fix first, and trains new inspectors in VR on real
            defects.
          </p>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Button href="#demo" variant="light">
              See the console ↗
            </Button>
            <Button href="#technology" variant="ghost" className="text-[#f2eee6]">
              <svg viewBox="0 0 16 16" className="size-3" aria-hidden="true">
                <path d="M5 3.5v9l7-4.5z" fill="currentColor" />
              </svg>
              How it works
            </Button>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap gap-2">
          <Chip tone="v" className="text-[#f2eee6]">
            Computer vision
          </Chip>
          <Chip tone="e" className="text-[#f2eee6]">
            Thermal analysis
          </Chip>
          <Chip tone="g" className="text-[#f2eee6]">
            Predictive maintenance
          </Chip>
          <Chip className="text-[#f2eee6]/75">VR training</Chip>
        </div>
      </Container>
    </section>
  );
}
