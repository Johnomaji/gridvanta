import { Console } from "../Console";
import { Container, Eyebrow, Heading, Lead, reveal } from "../ui";

export function Demo() {
  return (
    <section id="demo" className="night border-t border-line py-24 md:py-36">
      <Container>
        <div className="grid gap-8 md:grid-cols-[1fr_1fr] md:items-end" {...reveal()}>
          <div>
            <Eyebrow>04 — Demo</Eyebrow>
            <Heading>See it in action</Heading>
          </div>
          <Lead className="md:justify-self-end">
            A simulated inspection of a transmission corridor. Watch the drone fly the route, the
            models flag faults and the findings rank themselves, then open any finding for its
            evidence and trend.
          </Lead>
        </div>
        <div className="mt-14" {...reveal(120)}>
          <Console />
        </div>
        <p className="mt-5 text-[14px] text-mut">
          Simulated data for illustration, not a customer result. Try Thermal for heat, Compare for
          change since the last flight.
        </p>
      </Container>
    </section>
  );
}
