import type {
  BrandIdentity,
  NavigationItem,
  ResumeConfig,
  SectionId,
} from "@/types/portfolio";
import { siteConfig } from "./site";

export const SECTION_IDS: Record<SectionId, SectionId> = {
  home: "home",
  about: "about",
  projects: "projects",
  skills: "skills",
  experience: "experience",
  contact: "contact",
} as const;

export const BRAND_IDENTITY: BrandIdentity = {
  name: siteConfig.name,
  role: siteConfig.role,
  href: `/#${SECTION_IDS.home}`,
};

export const NAVIGATION_ITEMS: readonly NavigationItem[] = [
  { id: SECTION_IDS.home, label: "Home", href: `/#${SECTION_IDS.home}` },
  { id: SECTION_IDS.about, label: "About", href: `/#${SECTION_IDS.about}` },
  { id: SECTION_IDS.projects, label: "Projects", href: `/#${SECTION_IDS.projects}` },
  { id: SECTION_IDS.skills, label: "Skills", href: `/#${SECTION_IDS.skills}` },
  { id: SECTION_IDS.experience, label: "Experience", href: `/#${SECTION_IDS.experience}` },
  { id: SECTION_IDS.contact, label: "Contact", href: `/#${SECTION_IDS.contact}` },
] as const;

/**
 * Configure `href` (for example, "/resume/richie-dadubo-resume.pdf")
 * once the actual PDF file is placed inside `public/`.
 */
export const RESUME_CONFIG: ResumeConfig = {
  label: "Resume",
  href: "/resume",
  downloadName: "Richie-Dadubo-Resume.pdf",
  unavailableMessage: "Resume PDF is being updated and will be added soon.",
};
