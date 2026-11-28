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
  heading: "Exploring technology. Creating solutions. Designing experiences.",
  title: "IT Student | Developer | UI/UX Designer",
  description:
    "Passionate about exploring different areas of IT, from software development and interface design to system administration and computer networking, while continuously learning and building practical solutions.",
  portrait: {
    alt: "Richie Dadubo — IT Student, Developer, and UI/UX Designer",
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
