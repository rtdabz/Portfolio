import { PROJECTS } from "@/data/projects";
import type {
  ContributionEntry,
  JourneyMilestone,
  JourneyMilestoneIconKey,
  ProjectImageItem,
} from "@/types/portfolio";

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
  screenshot?: ProjectImageItem | null;
}

const PROJECT_IMAGE_BY_SLUG = new Map<string, ProjectImageItem>(
  PROJECTS.flatMap((project) =>
    project.image ? [[project.slug, project.image] as const] : [],
  ),
);

function getProjectScreenshot(slug: string): ProjectImageItem | null {
  return PROJECT_IMAGE_BY_SLUG.get(slug) ?? null;
}

export const EXPERIENCE_HEADER: ExperienceHeaderData = {
  eyebrow: "MY JOURNEY",
  heading: "Projects, client work, and technical practice.",
  description:
    "My contributions to academic and personal software projects, a short-term client engagement, and the IT skills I continue to practice.",
};

export const EXPERIENCE_SECTION_LABELS = {
  clientHeading: "Client Engagement",
  contributionsHeading: "Academic & Personal Projects",
} as const;

export const CLIENT_EXPERIENCES: readonly ClientExperienceEntry[] = [
  {
    id: "enebill",
    project: "ENEbill",
    context: "Client Engagement",
    role: "Software Testing, Debugging & UI Refinement",
    client: "Australia-based Client",
    duration: "6-day engagement",
    environment: "Replit",
    summary:
      "Tested ENEbill features, debugged issues, and refined UI components during a six-day engagement. I worked with the supervising developer to verify reported issues and agree on fixes.",
    contributionsHeading: "Key Contributions",
    contributions: [
      "Functional testing and bug identification",
      "Debugging and issue resolution",
      "UI refinement and consistency improvements",
      "Technical coordination and issue validation",
    ],
    screenshot: {
      src: "/images/enebill.jpg",
      alt: "ENEbill embedded network billing platform landing page and system overview preview",
      fit: "contain",
      width: 1024,
      height: 521,
    },
  },
] as const;

export const CONTRIBUTION_ENTRIES: readonly ContributionEntry[] = [
  {
    id: "rice-and-feeds-pos",
    title: "Rice & Feeds POS",
    projectName:
      "Offline-First Desktop Point-of-Sale & Inventory Management System",
    context: "Desktop Application Project",
    contribution:
      "React & TypeScript Desktop UI, Cashier/Inventory Workflows & Local SQLite Integration",
    status: "In Development",
    date: "Current Work",
    description:
      "Building an offline-first desktop point-of-sale and inventory system for rice and feed retailers, handling daily cashier metrics, stock status, and local data workflows.",
    technologies: [
      "React",
      "TypeScript",
      "Electron",
      "Laravel",
      "SQLite",
    ],
    screenshot: getProjectScreenshot("rice-and-feeds-pos"),
    highlighted: true,
  },
  {
    id: "barangay-information-system",
    title: "Barangay Information System",
    projectName: "Community Information & Administrative Platform",
    context: "Web Application Project",
    contribution: "Next.js Interface, Dashboard Workflows & UI/UX Design",
    status: "In Development",
    date: "Current Work",
    description:
      "Designing and building a responsive Next.js community platform for barangay announcements, public advisories, and administrative workflows.",
    technologies: ["Next.js", "React", "TypeScript"],
    screenshot: getProjectScreenshot("barangay-information-system"),
    highlighted: false,
  },
  {
    id: "tcc-academic-scheduling",
    title: "TCC Academic Scheduling — WICARS",
    projectName:
      "Web-Based Intelligent Conflict Detection and Recommendation System for Academic Scheduling",
    context: "Academic Capstone Project",
    contribution:
      "Backend Development: Laravel APIs, MySQL Schema, Role Access & CSP Conflict Logic",
    status: "In Development",
    date: "Current Work",
    description:
      "Leading backend development for our team capstone — building Laravel APIs, MySQL models, role-based access control, and rule/CSP-based conflict detection and schedule recommendations.",
    technologies: ["Laravel", "PHP", "MySQL", "React", "TypeScript"],
    screenshot: getProjectScreenshot("tcc-academic-scheduling"),
    highlighted: false,
  },
] as const;

const CONTRIBUTION_ICON_BY_ID: Record<string, JourneyMilestoneIconKey> = {
  "tcc-academic-scheduling": "scheduling",
  "rice-and-feeds-pos": "pos",
  "barangay-information-system": "records",
  friday: "ai",
};

export const JOURNEY_MILESTONES: readonly JourneyMilestone[] = [
  ...CLIENT_EXPERIENCES.map(
    (entry): JourneyMilestone => ({
      id: entry.id,
      group: "client",
      groupLabel: EXPERIENCE_SECTION_LABELS.clientHeading,
      icon: "client",
      title: entry.project,
      subtitle: entry.client,
      category: entry.context,
      role: entry.role,
      date: entry.duration,
      status: "Client Project",
      description: entry.summary,
      contributionsHeading: entry.contributionsHeading,
      contributions: entry.contributions,
      technologies: [entry.environment],
      environment: entry.environment,
      client: entry.client,
      screenshot: entry.screenshot ?? null,
      highlighted: true,
    }),
  ),
  ...CONTRIBUTION_ENTRIES.map((entry): JourneyMilestone => {
    const showSubtitle =
      entry.projectName.trim().toLowerCase() !== entry.title.trim().toLowerCase();

    return {
      id: entry.id,
      group: "projects",
      groupLabel: EXPERIENCE_SECTION_LABELS.contributionsHeading,
      icon: CONTRIBUTION_ICON_BY_ID[entry.id] ?? "project",
      title: entry.title,
      subtitle: showSubtitle ? entry.projectName : undefined,
      category: entry.context,
      role: entry.contribution,
      date: entry.date ?? entry.status,
      status: entry.status,
      description: entry.description,
      contributions: [],
      technologies: entry.technologies,
      screenshot: entry.screenshot ?? null,
      highlighted: entry.highlighted,
    };
  }),
];
