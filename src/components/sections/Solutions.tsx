import { GeoArt, PipelineArt, PowerArt } from "../SolutionArt";
import { Container, reveal, Statement } from "../ui";
import { SolutionTabs } from "./SolutionTabs";

const items = [
  {
    title: "Power lines & substations",
    text: "Inspection for transmission and distribution networks.",
    points: [
      "Insulator and hardware damage",
      "Hot spots on joints and transformers",
      "Vegetation near conductors",
    ],
    art: <PowerArt />,
  },
  {
    title: "Pipelines",
    text: "Surface and right-of-way monitoring along long routes.",
    points: [
      "Corrosion and coating loss",
      "Flange and valve condition",
      "Ground change and encroachment",
    ],
    art: <PipelineArt />,
  },
  {
    title: "Geothermal & renewables",
    text: "Plant and wellsite inspection for emerging clean power.",
    points: [
      "Thermal anomalies on surface equipment",
      "Leak and corrosion indicators",
      "Site condition over time",
    ],
    art: <GeoArt />,
  },
];

export function Solutions() {
  return (
    <section id="solutions" className="bg-bg2 pt-28 pb-24 md:pt-40 md:pb-36">
      <Statement eyebrow="03 — Use cases" title="One engine, three kinds of asset" />
      <Container>
        <div {...reveal(120)}>
          <SolutionTabs items={items} />
        </div>
      </Container>
    </section>
  );
}
