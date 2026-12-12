import { About } from "@/components/sections/About/About";
import { Contact } from "@/components/sections/Contact/Contact";
import { Experience } from "@/components/sections/Experience/Experience";
import { GitHubActivity } from "@/components/sections/GitHub/GitHubActivity";
import { HeroSection } from "@/components/sections/hero-section";
import { Projects } from "@/components/sections/Projects/Projects";
import { Skills } from "@/components/sections/Skills/Skills";

export default function HomePage() {
  return (
    <main id="main-content" tabIndex={-1} className="flex flex-1 flex-col bg-bg outline-none">
      <HeroSection />
      <Projects />
      <About />
      <Skills />
      <Experience />
      <GitHubActivity />
      <Contact />
    </main>
  );
}
