import type { ProjectImageItem, ProjectItem } from "@/types/portfolio";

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

export const PROJECTS_PREVIOUS_HEADER = {
  heading: "Previous Projects",
  description:
    "Earlier applications and prototypes preserved from GitHub.",
} as const;

export type ProjectFilterId = "all" | "current" | "previous";

export interface ProjectFilterOption {
  id: ProjectFilterId;
  label: string;
}

export const PROJECT_FILTERS: readonly ProjectFilterOption[] = [
  { id: "all", label: "All Projects" },
  { id: "current", label: "Current Work" },
  { id: "previous", label: "Previous Projects" },
] as const;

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
    tag: "Capstone Project",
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
  {
    slug: "classtrack",
    title: "ClassTrack",
    fullName: null,
    description:
      "An academic task management application designed to help students organize courses, manage assignments, track progress, and monitor deadlines through dashboard, Kanban, and calendar views. Includes Google Classroom synchronization.",
    technologies: ["Next.js", "React", "TypeScript", "Axios", "Tailwind CSS"],
    category: "Academic Task Management",
    status: "Archived",
    group: "previous",
    contribution: null,
    visualTheme: "task-kanban",
    featured: false,
    image: null,
    liveUrl: null,
    repoUrl: null,
    repoVisibility: "private",
    redirectUrl: null,
  },
  {
    slug: "point-of-sale",
    title: "Point of Sale",
    fullName: "For MKB Gaming Hub",
    description:
      "A retail management prototype featuring a checkout terminal, product and inventory management, barcode search, customer records, sales history, expense tracking, and stock adjustments.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Recharts"],
    category: "Mini-Capstone Project",
    tag: "3rd Year Project",
    status: "Archived",
    group: "previous",
    contribution: null,
    visualTheme: "retail-pos",
    featured: false,
    image: null,
    liveUrl: null,
    repoUrl: "https://github.com/rtdabz/Point-of-Sale",
    repoVisibility: "public",
    redirectUrl: null,
  },
  {
    slug: "taskflow",
    title: "TaskFlow",
    fullName: "Smart Task Management System",
    description:
      "A role-based task management system built with Laravel and React for teams to assign tasks, manage roles, track completion analytics, and collaborate with real-time updates, two-factor authentication, and Docker support.",
    technologies: [
      "Laravel",
      "PHP",
      "React",
      "TypeScript",
      "Inertia.js",
      "Tailwind CSS",
      "MySQL",
      "Docker",
    ],
    category: "Web Application",
    status: "Archived",
    group: "previous",
    contribution: null,
    visualTheme: "task-kanban",
    featured: false,
    image: null,
    liveUrl: null,
    repoUrl: "https://github.com/ItsMeShrewt/taskflow-ai-assitant",
    repoVisibility: "public",
    redirectUrl: null,
  },
  {
    slug: "facility-access",
    title: "Facility Access",
    fullName: "Facility Access Monitoring System (FAMS)",
    description:
      "A web-based classroom and laboratory reservation and monitoring system that tracks room usage, records access duration, and displays room availability to prevent scheduling conflicts.",
    technologies: ["PHP", "MySQL", "JavaScript", "HTML", "CSS", "Bootstrap"],
    category: "Web Application",
    tag: "2nd Year Project",
    status: "Archived",
    group: "previous",
    contribution: null,
    visualTheme: "facility-access",
    featured: false,
    image: null,
    liveUrl: null,
    repoUrl: "https://github.com/ItsMeShrewt/Facility-Access",
    repoVisibility: "public",
    redirectUrl: null,
  },
  {
    slug: "banking-system",
    title: "Banking System",
    fullName: null,
    description:
      "A Java console banking application supporting Savings and Current account creation, account detail lookup, Philippine Peso deposits, balance-checked withdrawals, and inter-account fund transfers.",
    technologies: ["Java"],
    category: "Console Application",
    tag: "1st Year Project",
    status: "Archived",
    group: "previous",
    contribution: null,
    visualTheme: "banking-console",
    featured: false,
    image: null,
    liveUrl: null,
    repoUrl: "https://github.com/ItsMeShrewt/BankingSystem",
    repoVisibility: "public",
    redirectUrl: null,
  },
] as const;

export function getFeaturedProjects(): ProjectItem[] {
  return PROJECTS.filter((project) => project.featured);
}

export function getPreviousProjects(): ProjectItem[] {
  return PROJECTS.filter((project) => project.group === "previous");
}

export function filterProjects(filter: ProjectFilterId): ProjectItem[] {
  switch (filter) {
    case "current":
      return PROJECTS.filter((project) => project.group !== "previous");
    case "previous":
      return getPreviousProjects();
    case "all":
      return [...PROJECTS];
  }
}

export function getProjectImages(project: ProjectItem): ProjectImageItem[] {
  const merged: ProjectImageItem[] = [];
  const seenSrc = new Set<string>();

  if (project.image) {
    merged.push(project.image);
    seenSrc.add(project.image.src);
  }

  if (project.images) {
    for (const item of project.images) {
      if (!seenSrc.has(item.src)) {
        merged.push(item);
        seenSrc.add(item.src);
      }
    }
  }

  return merged;
}
