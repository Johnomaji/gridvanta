import Image from "next/image";
import cynthiaUbaPhoto from "../../../public/team/cynthia-uba.jpg";
import obedAbojePhoto from "../../../public/team/obed-aboje.jpg";
import paulOkpePhoto from "../../../public/team/paul-okpe.jpg";
import { Container, Eyebrow, Heading, reveal } from "../ui";
import { TeamCarousel } from "./TeamCarousel";
import { LinkedInLink } from "../LinkedInLink";

const team = [
  {
    name: "Cynthia Uba",
    role: "Founder & CEO",
    text: "Company vision, partnerships and pilot relationships.",
    photo: cynthiaUbaPhoto,
    initials: "CU",
  },
  {
    name: "Obed Aboje",
    role: "CTO & Lead Developer",
    text: "Computer-vision models, edge deployment and engineering.",
    photo: obedAbojePhoto,
    initials: "OA",
  },
  {
    name: "Paul Okpe",
    role: "Head of Product & Operations",
    text: "Product roadmap, pilot delivery and day-to-day operations.",
    photo: paulOkpePhoto,
    initials: "PO",
  },
];

export function Team() {
  return (
    <section id="team" className="overflow-hidden py-24 md:py-36">
      <Container>
        <div {...reveal()}>
          <Eyebrow>06 — Leadership</Eyebrow>
          <Heading>The team behind the lens</Heading>
        </div>
        <TeamCarousel>
          {team.map((m, i) => (
            <article
              key={m.name}
              {...reveal(i * 100)}
              className="group w-[min(84vw,440px)] flex-none snap-start"
            >
              <div className="night relative aspect-[4/5] overflow-hidden">
                <LinkedInLink name={m.name} className="absolute right-3 bottom-3" />
                {m.photo ? (
                  <Image
                    src={m.photo}
                    alt={`${m.name}, ${m.role}`}
                    fill
                    sizes="(min-width: 768px) 440px, 84vw"
                    className="object-cover transition-transform duration-[1.2s] group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="grid size-full place-items-center bg-[radial-gradient(70%_60%_at_70%_20%,rgb(233_184_36/0.22),transparent_70%),radial-gradient(60%_60%_at_20%_90%,rgb(229_103_63/0.18),transparent_70%)]">
                    <span
                      aria-hidden="true"
                      className="font-display text-[clamp(72px,9vw,120px)] text-white/90"
                    >
                      {m.initials}
                    </span>
                  </div>
                )}
                <span className="absolute top-4 left-4 border border-white/30 bg-black/45 px-3 py-2 font-mono text-[11px] tracking-[0.14em] text-white uppercase backdrop-blur-md">
                  {m.role}
                </span>
              </div>
              <h3 className="mt-6 font-display text-[26px] tracking-[-0.025em]">{m.name}</h3>
              <p className="mt-2 text-mut">{m.text}</p>
            </article>
          ))}
        </TeamCarousel>
      </Container>
    </section>
  );
}
