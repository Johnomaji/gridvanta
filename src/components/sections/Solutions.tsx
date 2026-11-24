import { GeoArt, PipelineArt, PowerArt } from "../SolutionArt";
import { Container, Eyebrow, Heading, reveal } from "../ui";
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
    <section id="solutions" className="py-24 md:py-36">
      <Container>
        <div {...reveal()}>
          <Eyebrow>03 — Use cases</Eyebrow>
          <Heading className="max-w-[16ch]">One engine, three kinds of asset</Heading>
        </div>
        <div {...reveal(120)}>
          <SolutionTabs items={items} />
        </div>
      </Container>
    </section>
  );
}
