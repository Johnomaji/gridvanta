import { LateArt, ReviewArt, ScaleArt, SkillsArt } from "../ProblemArt";
import { Container, reveal, Statement } from "../ui";
import { ProblemCards } from "./ProblemCards";

const cards = [
  {
    title: "Scale",
    text: "Assets run across long distances and rough terrain. Crews can’t see every span, so inspection is sampled rather than continuous.",
    art: <ScaleArt />,
  },
  {
    title: "Review bottleneck",
    text: "One drone survey yields thousands of high-resolution images. Manual review is slow, varies between inspectors, and delivers findings weeks late.",
    art: <ReviewArt />,
  },
  {
    title: "Late detection",
    text: "Faults are often found after failure. Without like-for-like comparison over time, slow degradation such as a warming joint goes unseen.",
    art: <LateArt />,
  },
  {
    title: "Skills gap",
    text: "Experienced inspectors are retiring, and training new ones means climbing live assets, which is slow and risky.",
    art: <SkillsArt />,
  },
];

const rows = [
  [
    "Data capture",
    "Ad-hoc flights, files on drives",
    "Planned, repeatable routes, geo-registered to asset IDs",
  ],
  [
    "Defect finding",
    "Manual review of every image",
    "Models triage every image; people review ranked findings",
  ],
  [
    "Prioritisation",
    "Inspector judgement, inconsistent",
    "Severity score from defect type, size, criticality and trend",
  ],
  ["Change over time", "Rarely compared", "Automatic like-for-like comparison on each re-flight"],
  ["Training", "Shadowing and climbing", "VR scenarios built from real defect footage"],
  ["Output", "PDF reports", "Ranked work list via dashboard and API"],
];

export function Problem() {
  return (
    <section id="problem" className="pt-28 pb-24 md:pt-40 md:pb-36">
      <Statement
        eyebrow="01 — The problem & the solution"
        title="Inspection doesn’t scale. Faults do."
        lead="Energy networks span thousands of kilometres, yet condition data still depends on people reviewing images by hand. That gap is where outages, fires and leaks begin."
        action={{ href: "#demo", label: "See the console ↗" }}
      />
      <Container>
        <ProblemCards cards={cards} />

        <div className="mt-24 md:mt-32" {...reveal()}>
          <table className="w-full border-collapse text-left max-md:block">
            <thead className="max-md:sr-only">
              <tr className="font-mono text-[12px] tracking-[0.16em] text-mut uppercase">
                <th scope="col" className="w-[22%] pb-5 font-normal">
                  Step
                </th>
                <th scope="col" className="w-[34%] pb-5 font-normal">
                  Today
                </th>
                <th scope="col" className="pb-5 font-normal text-text">
                  With Gridvanta
                </th>
              </tr>
            </thead>
            <tbody className="max-md:grid max-md:gap-3">
              {rows.map(([step, today, withG]) => (
                <tr
                  key={step}
                  className="border-t border-line max-md:grid max-md:gap-3 max-md:border max-md:bg-panel max-md:p-5"
                >
                  <th
                    scope="row"
                    className="py-6 pr-6 align-top font-mono text-[13px] font-medium tracking-[0.1em] uppercase max-md:p-0"
                  >
                    {step}
                  </th>
                  <td className="py-6 pr-6 align-top text-mut max-md:p-0">
                    <span
                      aria-hidden="true"
                      className="mb-1 block font-mono text-[11px] tracking-[0.14em] uppercase md:hidden"
                    >
                      Today
                    </span>
                    {today}
                  </td>
                  <td className="py-6 align-top max-md:p-0">
                    <span
                      className="mr-3 inline-block size-[7px] -translate-y-px bg-volt"
                      aria-hidden="true"
                    />
                    {withG}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  );
}
