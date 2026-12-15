import { About } from "@/components/About";
import { Approach } from "@/components/Approach";
import { Contact, Footer } from "@/components/Contact";
import { CursorGlow } from "@/components/CursorGlow";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Skills } from "@/components/Skills";

export default function Home() {
  return (
    <>
      <CursorGlow />
      <Nav />
      <main>
        <Hero />
        <About />
        <Approach />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
