import { SECTION_IDS } from "@/data/navigation";
import type { SectionId } from "@/types/portfolio";

export interface HeroCtaItem {
  label: string;
  href: string;
  targetSectionId: SectionId;
}

export interface HeroPortrait {
  alt: string;
}

export interface HeroContent {
  eyebrow: string;
  heading: string;
  title: string;
  description: string;
  portrait: HeroPortrait;
  primaryCta: HeroCtaItem;
  secondaryCta: HeroCtaItem;
}

export const HERO_CONTENT: HeroContent = {
  eyebrow: "HELLO, I'M RICHIE",
  heading:
    "Building digital experiences through curiosity, creativity, and technology.",
  title: "Full-Stack Developer & UI/UX Designer",
  description:
    "I'm passionate about exploring technology and building practical digital solutions. From software development and interface design to system administration and computer networking, I continuously learn and develop skills across different areas of IT.",
  portrait: {
    alt: "Richie Dadubo — Full-Stack Developer & UI/UX Designer",
  },
  primaryCta: {
    label: "Explore Projects",
    href: `/#${SECTION_IDS.projects}`,
    targetSectionId: SECTION_IDS.projects,
  },
  secondaryCta: {
    label: "Get in Touch",
    href: `/#${SECTION_IDS.contact}`,
    targetSectionId: SECTION_IDS.contact,
  },
};
