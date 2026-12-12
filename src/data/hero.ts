import { SECTION_IDS } from "@/data/navigation";
import { RESUME_DATA } from "@/data/resume";
import { siteConfig } from "@/data/site";
import type { SectionId } from "@/types/portfolio";

export interface HeroCtaItem {
  label: string;
  href: string;
  targetSectionId?: SectionId;
  download?: string;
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
  eyebrow: "Richie Dadubo",
  heading: "I build software for everyday operations.",
  title: siteConfig.role,
  description:
    "I design and develop web and desktop applications for workflows like retail inventory, community services, and academic scheduling.",
  portrait: {
    alt: "Portrait of Richie Dadubo",
  },
  primaryCta: {
    label: "View Selected Work",
    href: `/#${SECTION_IDS.projects}`,
    targetSectionId: SECTION_IDS.projects,
  },
  secondaryCta: {
    label: "Download Résumé",
    href: RESUME_DATA.pdfHref,
    download: RESUME_DATA.downloadName,
  },
};
