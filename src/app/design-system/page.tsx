import type { Metadata } from "next";
import Link from "next/link";
import { Logo, LogoMark } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Chip, Container } from "@/components/ui";
import { Swatches } from "./Swatches";

export const metadata: Metadata = {
  title: "Design system",
  description:
    "Basalt, Volt & Ember: Gridvanta's colour, typography, components, motion and voice for infrastructure inspection.",
  alternates: { canonical: "/design-system" },
};

const h3 = "mt-16 mb-2 font-display text-[22px] tracking-[-0.01em]";
const card = "mt-6 rounded-2xl border border-line bg-panel p-6 md:p-8";
const mono = "font-mono text-[12px] tracking-[0.12em] text-mut";

function Table({ rows }: { rows: string[][] }) {
  return (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full min-w-[520px] border-collapse text-left text-[15px]">
        <tbody>
          {rows.map(([a, b]) => (
            <tr key={a} className="border-t border-line">
              <td className="w-[160px] py-3.5 pr-4 font-mono text-[13px] text-acc">{a}</td>
              <td className="py-3.5 text-mut">{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function DesignSystem() {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-bg/88 backdrop-blur-md">
        <Container className="flex h-[68px] items-center justify-between gap-4">
          <Link href="/" aria-label="Gridvanta home">
            <Logo />
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/" className="rounded-full px-3 py-2 text-[15px] text-mut hover:text-text">
              ← Back to site
            </Link>
          </div>
        </Container>
      </header>
      <main>
        <Container className="max-w-[1120px] pt-20 pb-28">
          <p className="mb-4 font-mono text-[12px] tracking-[0.22em] text-acc uppercase">
            Design system v1.0
          </p>
          <h1 className="font-display text-[clamp(36px,6vw,72px)] leading-[1.02] tracking-[-0.03em]">
            Basalt, Volt &amp; Ember
          </h1>
          <p className="mt-6 max-w-[60ch] text-[18px] text-mut">
            A dark, instrument-panel look for infrastructure inspection. Basalt surfaces keep the
            data calm; volt yellow marks action and attention; ember orange means fault; geo green
            means healthy.
          </p>

          <h2 className={h3}>Colour</h2>
          <Swatches />

          <h2 className={h3}>Restraint</h2>
          <p className="max-w-[60ch] text-mut">
            One accent colour (volt) for action. Ember appears only for faults and heat, geo only
            for healthy states. Surfaces stay flat; the severity bar is the only gradient.
          </p>

          <h2 className={h3}>Typography</h2>
          <div className={card}>
            <p className={mono}>DISPLAY · UNBOUNDED 700</p>
            <p className="mt-2 mb-6 font-display text-[clamp(28px,4vw,46px)] leading-[1.08]">
              Find the fault first
            </p>
            <p className={mono}>BODY · DM SANS 400/500/600</p>
            <p className="mt-2 mb-6">
              Inspection findings are ranked by severity so crews fix the right thing first.
            </p>
            <p className={mono}>DATA · JETBRAINS MONO 500</p>
            <p className="mt-2 font-mono font-medium">SEV 0.87 · TOWER 14 · SPAN B</p>
          </div>
          <Table
            rows={[
              ["H1", "clamp 2.1–4.2rem · Unbounded 700 · −0.02em"],
              ["H2", "clamp 1.7–2.9rem · Unbounded 700"],
              ["H3", "1.05rem · Unbounded 700"],
              ["Body", "16px / 1.65 · DM Sans"],
              ["Label", "0.64–0.72rem · mono · uppercase · +0.16–0.24em"],
            ]}
          />

          <h2 className={h3}>Components</h2>
          <div className={card}>
            <div className="flex flex-wrap gap-3">
              <span className="inline-flex min-h-11 items-center rounded-lg bg-volt px-5 font-mono text-[13px] font-semibold tracking-[0.08em] text-ink uppercase">
                Primary
              </span>
              <span className="inline-flex min-h-11 items-center rounded-lg border border-line px-5 font-mono text-[13px] font-semibold tracking-[0.08em] uppercase">
                Secondary
              </span>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <Chip>Default</Chip>
              <Chip tone="v">Volt</Chip>
              <Chip tone="e">Fault</Chip>
              <Chip tone="g">Healthy</Chip>
            </div>
          </div>
          <Table
            rows={[
              ["Radius", "8 inputs/buttons · 10 inner panels · 16 cards · 99 chips"],
              ["Spacing", "4 · 8 · 14 · 18 · 26 · 44 · 84px sections"],
              ["Borders", "1px --line; hover shifts to volt at 55%"],
              ["Layout", "1120px max · 20px gutters · 3-up cards collapse at 860px"],
            ]}
          />

          <h2 className={h3}>Colour meaning</h2>
          <Table
            rows={[
              ["Volt", "Primary action, focus ring, key figures"],
              ["Ember", "Faults, thermal hot spots, high severity"],
              ["Geo", "Healthy state, improving trend"],
              ["Never", "Use red-green alone to carry meaning; pair with labels"],
            ]}
          />

          <h2 className={h3}>Motion &amp; accessibility</h2>
          <div className={card}>
            <p>
              Motion is limited to a 2s pulse on fault markers and a 0.4s thermal view fade; both
              respect reduced-motion. Body text meets WCAG AA on basalt and bone. Focus rings are
              2px volt. Light mode swaps to a warm paper palette with deeper volt text.
            </p>
          </div>

          <h2 className={h3}>Logo &amp; voice</h2>
          <div className={`${card} flex flex-col gap-6 sm:flex-row sm:items-center`}>
            <LogoMark className="size-16" />
            <p>
              The mark is a hexagonal G: a grid cell whose open arm ends at an ember fault node that
              pulses like a radar ping. Keep clear space of one hexagon-width. Voice: plain,
              precise, calm. Claims are specific and labelled as targets or samples until verified
              in pilots.
            </p>
          </div>
        </Container>
      </main>
    </>
  );
}
