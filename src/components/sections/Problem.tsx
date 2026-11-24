import { LateArt, ReviewArt, ScaleArt, SkillsArt } from "../ProblemArt";
import { Container, Eyebrow, Heading, Lead, reveal } from "../ui";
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
    <section id="problem" className="py-24 md:py-36">
      <Container>
        <div className="mx-auto max-w-[900px] text-center" {...reveal()}>
          <Eyebrow>01 — The problem &amp; the solution</Eyebrow>
          <Heading>Inspection doesn’t scale. Faults do.</Heading>
          <Lead className="mx-auto">
            Energy networks span thousands of kilometres, yet condition data still depends on people
            reviewing images by hand. That gap is where outages, fires and leaks begin.
          </Lead>
        </div>
        <ProblemCards cards={cards} />

        <div className="mt-24 md:mt-32" {...reveal()}>
          <table className="w-full border-collapse text-left max-md:block">
            <thead className="max-md:sr-only">
              <tr className="font-mono text-[12px] tracking-[0.16em] text-mut uppercase">
                <th scope="col" className="w-[22%] pb-5 font-medium">
                  Step
                </th>
                <th scope="col" className="w-[34%] pb-5 font-medium">
                  Today
                </th>
                <th scope="col" className="pb-5 font-medium text-acc">
                  With Gridvanta
                </th>
              </tr>
            </thead>
            <tbody className="max-md:grid max-md:gap-3">
              {rows.map(([step, today, withG]) => (
                <tr
                  key={step}
                  className="border-t border-line max-md:grid max-md:gap-3 max-md:rounded-2xl max-md:border max-md:bg-panel max-md:p-5"
                >
                  <th
                    scope="row"
                    className="py-5 pr-6 align-top font-display text-[15px] tracking-normal max-md:p-0"
                  >
                    {step}
                  </th>
                  <td className="py-5 pr-6 align-top text-mut max-md:p-0">
                    <span
                      aria-hidden="true"
                      className="mb-1 block font-mono text-[11px] tracking-[0.14em] uppercase md:hidden"
                    >
                      Today
                    </span>
                    {today}
                  </td>
                  <td className="py-5 align-top max-md:p-0">
                    <span
                      className="mr-2.5 inline-block size-2 -translate-y-px rounded-full bg-volt"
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
