export const dynamic = "force-static";

import Hero from "@/components/Hero";
import ProgramsPreview from "@/components/ProgramsPreview";
import SongsPreview from "@/components/SongsPreview";
import About from "@/components/About";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <ProgramsPreview />
      <SongsPreview />
      <About />
      <Contact />
    </main>
  );
}
