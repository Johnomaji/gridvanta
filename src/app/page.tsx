import { Contact } from "@/components/sections/Contact";
import { Demo } from "@/components/sections/Demo";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Nav } from "@/components/sections/Nav";
import { Problem } from "@/components/sections/Problem";
import { Solutions } from "@/components/sections/Solutions";
import { Stack } from "@/components/sections/Stack";
import { Team } from "@/components/sections/Team";
import { Technology } from "@/components/sections/Technology";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Technology />
        <Solutions />
        <Demo />
        <Stack />
        <Team />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
