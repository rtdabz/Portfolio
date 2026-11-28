import type { ContributionEntry } from "@/types/portfolio";

export interface ExperienceHeaderData {
  eyebrow: string;
  heading: string;
  description: string;
}

export interface ClientExperienceEntry {
  id: string;
  project: string;
  context: string;
  role: string;
  client: string;
  duration: string;
  environment: string;
  summary: string;
  contributionsHeading: string;
  contributions: readonly string[];
}

export const EXPERIENCE_HEADER: ExperienceHeaderData = {
  eyebrow: "MY JOURNEY",
  heading: "Learning, building, and contributing.",
  description:
    "Every project is an opportunity to explore new technologies, solve problems, and improve my skills. Here's a look at my development journey and technical contributions.",
};

export const EXPERIENCE_SECTION_LABELS = {
  clientHeading: "Client Experience",
  contributionsHeading: "Academic & Personal Projects",
} as const;

export const CLIENT_EXPERIENCES: readonly ClientExperienceEntry[] = [
  {
    id: "enebill",
    project: "ENEbill",
    context: "Client Engagement",
    role: "QA Tester & Junior Software Developer",
    client: "Australia-based Client",
    duration: "Short-term Delegated Engagement · 6 Days",
    environment: "Replit",
    summary:
      "Contributed to the development and quality improvement of ENEbill, a large-scale software system for an Australia-based client. Responsibilities included testing system functionalities, identifying and resolving bugs, refining UI components, and coordinating with the supervising developer to validate issues and determine appropriate fixes.",
    contributionsHeading: "Key Contributions",
    contributions: [
      "Functional testing and bug identification",
      "Debugging and issue resolution",
      "UI refinement and consistency improvements",
      "Technical coordination and issue validation",
    ],
  },
] as const;

export const CONTRIBUTION_ENTRIES: readonly ContributionEntry[] = [
  {
    id: "tcc-academic-scheduling",
    title: "TCC Academic Scheduling",
    projectName:
      "Web-Based Intelligent Conflict Detection and Recommendation System for Academic Scheduling",
    context: "Academic / Capstone Project",
    contribution: "Backend Development",
    status: "In Development",
    description:
      "Contributing to the development of an academic scheduling system focused on detecting scheduling conflicts and providing recommendations to support better scheduling decisions.",
    technologies: ["Laravel", "PHP", "React", "TypeScript", "MySQL"],
    highlighted: true,
  },
  {
    id: "rice-and-feeds-pos",
    title: "Rice & Feeds POS",
    projectName:
      "Offline-First Point-of-Sale and Inventory Management System",
    context: "Personal / Development Project",
    contribution: "Full-Stack Development",
    status: "In Development",
    description:
      "Working on a desktop-based point-of-sale and inventory management application designed to support daily retail and wholesale operations.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Electron",
      "Laravel",
      "SQLite",
    ],
    highlighted: false,
  },
  {
    id: "barangay-information-system",
    title: "Barangay Information System",
    projectName: "Barangay Information System",
    context: "Web Application Project",
    contribution: "Full-Stack Development and UI/UX Design",
    status: "In Development",
    description:
      "Developing a web-based information management platform focused on organizing barangay records and supporting administrative operations.",
    technologies: ["Next.js", "React", "TypeScript"],
    highlighted: false,
  },
  {
    id: "friday",
    title: "FRIDAY",
    projectName: "Personal AI Assistant",
    context: "Personal / Exploration Project",
    contribution: "Full-Stack Development and UI/UX Design",
    status: "In Development",
    description:
      "Exploring the development of a personal assistant concept centered on voice interaction and a more natural desktop and mobile experience.",
    technologies: ["Next.js", "TypeScript", "SQLite"],
    highlighted: false,
  },
] as const;
