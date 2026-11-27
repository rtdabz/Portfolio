import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { HeroSectionClient } from "@/components/sections/hero-section-client";
import { HERO_CONTENT } from "@/data/hero";
import { SECTION_IDS } from "@/data/navigation";
import { getConfiguredSocialLinks } from "@/data/social";

export function HeroSection() {
  const configuredSocialLinks = getConfiguredSocialLinks();

  return (
    <Section
      id={SECTION_IDS.home}
      spacing="none"
      aria-label="Introduction"
      className="relative flex flex-1 items-center overflow-x-clip py-12 sm:py-16 lg:min-h-[calc(100dvh-4.5rem)] lg:py-20"
    >
      {/* Ambient black-purple-black lighting & subtle square grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="hero-ambient-lighting absolute inset-0" />
        <div className="hero-square-grid absolute inset-0" />
      </div>

      <Container className="relative z-10">
        <HeroSectionClient
          content={HERO_CONTENT}
          socialLinks={configuredSocialLinks}
        />
      </Container>
    </Section>
  );
}
