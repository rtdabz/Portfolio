import { About } from "@/components/sections/About/About";
import { Contact } from "@/components/sections/Contact/Contact";
import { Experience } from "@/components/sections/Experience/Experience";
import { GitHubActivity } from "@/components/sections/GitHub/GitHubActivity";
import { HeroSection } from "@/components/sections/hero-section";
import { Projects } from "@/components/sections/Projects/Projects";
import { Skills } from "@/components/sections/Skills/Skills";

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col bg-bg">
      <HeroSection />
      <About />
      <Projects />
      <GitHubActivity />
      <Skills />
      <Experience />
      <Contact />
    </main>
  );
}
