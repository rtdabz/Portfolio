import type { ProjectItem } from "@/types/portfolio";

export interface ProjectsSectionHeaderData {
  eyebrow: string;
  heading: string;
  description: string;
}

export const PROJECTS_HEADER: ProjectsSectionHeaderData = {
  eyebrow: "SELECTED WORK",
  heading: "Projects I've worked on.",
  description:
    "Featured applications and digital solutions I've developed, explored, and continue to improve.",
};

export const PROJECTS_ARCHIVE_HEADER: ProjectsSectionHeaderData = {
  eyebrow: "ALL PROJECTS",
  heading: "All projects.",
  description:
    "A complete look at the web applications, desktop software, and exploration projects I've built and contributed to.",
};

export const PROJECTS_NAVIGATION = {
  viewAllLabel: "View All Projects",
  viewAllHref: "/projects",
  backLabel: "Back to Portfolio",
  backHref: "/#projects",
} as const;

export const PROJECTS: readonly ProjectItem[] = [
  {
    slug: "tcc-academic-scheduling",
    title: "TCC Academic Scheduling",
    fullName:
      "Web-Based Intelligent Conflict Detection and Recommendation System for Academic Scheduling",
    description:
      "An academic scheduling system designed to detect scheduling conflicts and provide recommendations to support better class scheduling decisions.",
    technologies: ["Laravel", "PHP", "React", "TypeScript", "MySQL"],
    category: "Web Application",
    status: "In Development",
    contribution: "Backend Development and System Logic",
    visualTheme: "scheduling",
    featured: true,
    image: {
      src: "/images/tcc-academic-scheduling.png",
      alt: "TCC Academic Scheduling web platform landing page and VPAA dashboard preview",
    },
    liveUrl: null,
    repoUrl: null,
    redirectUrl: "https://tccsched.site",
  },
  {
    slug: "rice-and-feeds-pos",
    title: "Rice & Feeds POS",
    fullName: null,
    description:
      "An offline-first desktop point-of-sale and inventory management system designed to support daily retail and wholesale operations.",
    technologies: ["React", "TypeScript", "Vite", "Electron", "Laravel", "SQLite"],
    category: "Desktop Application",
    status: "In Development",
    contribution: "Full-Stack Development",
    visualTheme: "desktop-ledger",
    featured: false,
    image: {
      src: "/images/rice-and-feeds-pos.png",
      alt: "GrainFlow Rice & Feeds POS desktop overview showing sales metrics, revenue chart, and inventory status",
      fit: "contain",
      width: 1018,
      height: 521,
    },
    liveUrl: null,
    repoUrl: null,
    redirectUrl: null,
  },
  {
    slug: "barangay-information-system",
    title: "Barangay Information System",
    fullName: null,
    description:
      "A web-based information management platform designed to organize barangay records and support administrative operations.",
    technologies: ["Next.js", "React", "TypeScript"],
    category: "Web Application",
    status: "In Development",
    contribution: "Full-Stack Development and UI/UX Design",
    visualTheme: "records-system",
    featured: false,
    image: {
      src: "/images/barangay-information-system.png",
      alt: "Barangay Cebole community portal landing page and advisory overview",
    },
    liveUrl: null,
    repoUrl: null,
    redirectUrl: null,
  },
  {
    slug: "friday",
    title: "FRIDAY",
    fullName: null,
    description:
      "A personal AI assistant concept designed around voice-based interaction and a more natural desktop and mobile experience.",
    technologies: ["Next.js", "TypeScript", "Gemini Live API", "SQLite"],
    category: "AI / Personal Project",
    status: "In Development",
    contribution: "Full-Stack Development and UI/UX Design",
    visualTheme: "voice-ai",
    featured: true,
    image: null,
    liveUrl: null,
    repoUrl: null,
    redirectUrl: null,
  },
] as const;

export function getFeaturedProjects(): ProjectItem[] {
  return PROJECTS.filter((project) => project.featured);
}
