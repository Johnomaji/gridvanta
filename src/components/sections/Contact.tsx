import { site } from "@/site";
import { Container, Eyebrow, Heading, Lead, reveal } from "../ui";
import { ContactForm } from "./ContactForm";

export function Contact() {
  const details = [
    [
      "Email",
      <a key="e" href={`mailto:${site.email}`} className="hover:text-acc">
        {site.email}
      </a>,
    ],
    ["Address", site.address],
    [
      "Phone",
      <a key="p" href={site.phoneHref} className="hover:text-acc">
        {site.phone}
      </a>,
    ],
    ["Focus", "Pilots · Partnerships · Investors"],
  ] as const;

  return (
    <section id="contact" className="border-t border-line py-24 md:py-36">
      <Container className="grid gap-14 lg:grid-cols-[1fr_1fr]">
        <div {...reveal()}>
          <Eyebrow>07 — Contact</Eyebrow>
          <Heading>Let’s inspect your network</Heading>
          <Lead>
            Utilities, pipeline and plant operators, and inspection contractors: tell us about your
            assets and we’ll reply within two working days.
          </Lead>
          <dl className="mt-12 grid gap-px overflow-hidden rounded-[22px] border border-line bg-line sm:grid-cols-2">
            {details.map(([label, value]) => (
              <div key={label} className="bg-panel p-6">
                <dt className="font-mono text-[12px] tracking-[0.14em] text-mut uppercase">
                  {label}
                </dt>
                <dd className="mt-2 text-[16px]">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div {...reveal(140)} className="rounded-[28px] border border-line bg-panel p-7 md:p-10">
          <h3 className="mb-7 font-display text-[clamp(22px,2.2vw,30px)] tracking-[-0.02em]">
            Send us a message
          </h3>
          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
