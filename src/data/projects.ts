import type { ProjectImageItem, ProjectItem } from "@/types/portfolio";

export const enebillExperience = {
  role: "Software QA & UI Testing Assistant",
  context: "Short-Term Project Experience",
  duration: "6 Days",
  responsibilities: [
    "Tested application features and identified software bugs.",
    "Reported issues requiring correction.",
    "Assisted with minor UI refinements and improvements.",
  ],
} as const;

export interface ProjectsSectionHeaderData {
  eyebrow: string;
  heading: string;
  description: string;
}

export const PROJECTS_HEADER: ProjectsSectionHeaderData = {
  eyebrow: "SELECTED WORK",
  heading: "Software I’ve helped build.",
  description:
    "Selected web and desktop applications, with my contributions to the interfaces, workflows, and backend systems.",
};

export const PROJECTS_ARCHIVE_HEADER: ProjectsSectionHeaderData = {
  eyebrow: "ALL PROJECTS",
  heading: "All projects",
  description:
    "Explore my web and desktop applications, short-term QA work, and earlier prototypes.",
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
    dashboardSummary: "I lead backend development for class scheduling.",
    selectedSummary:
      "TCCSched helps academic staff spot class scheduling conflicts and find alternative schedules. I lead backend development for our capstone team, building Laravel APIs, designing the MySQL schema, and writing conflict detection rules.",
    title: "TCC Academic Scheduling — WICARS",
    fullName:
      "Web-Based Intelligent Conflict Detection and Recommendation System for Academic Scheduling",
    description:
      "Academic capstone system built with a team to detect class scheduling conflicts and generate schedule recommendations using rule-based validation, Constraint Satisfaction Problem (CSP) logic, and role-based access.",
    technologies: ["Laravel", "PHP", "MySQL", "React", "TypeScript"],
    category: "Web Application",
    tag: "Capstone Project",
    status: "In Development",
    contribution:
      "I lead backend development for TCCSched. I build Laravel APIs, design the MySQL schema, and implement role-based access and scheduling rules that detect conflicts and suggest alternative time slots.",
    visualTheme: "scheduling",
    featured: true,
    image: {
      src: "/images/tcc-academic-scheduling.png",
      alt: "TCC Academic Scheduling web platform landing page and VPAA dashboard preview",
    },
    liveUrl: "https://tccsched.site/",
    repoUrl: null,
  },
  {
    slug: "discover-quezon",
    title: "Discover Quezon",
    dashboardSummary: "I built a local guide to Quezon, Bukidnon.",
    selectedSummary:
      "I built an interactive guide to Quezon, Bukidnon, with maps, local stories, and a directory of all 31 barangays.",
    description:
      "An independent community and tourism guide to Quezon, Bukidnon. Visitors can explore destinations on a map, find local businesses and events, and browse all 31 barangays.",
    technologies: ["Next.js", "TypeScript", "Leaflet", "Prisma", "MySQL"],
    category: "Web Application",
    status: "In Development",
    contribution:
      "I built the responsive guide, integrated OpenStreetMap with Leaflet, and created the dashboard editors use to manage local content.",
    visualTheme: "records-system",
    featured: true,
    image: {
      src: "/images/discover-quezon.jpg",
      alt: "Discover Quezon homepage overlooking the green hills of Bukidnon",
      width: 1440,
      height: 760,
    },
    liveUrl: "https://quezon-bukidnon.vercel.app/",
    repoUrl: "https://github.com/rtdabz/Discover-Quezon",
  },
  {
    slug: "rice-and-feeds-pos",
    dashboardSummary: "I built a desktop dashboard for tracking sales and inventory.",
    selectedSummary:
      "The dashboard shows daily revenue, transaction counts, and low-stock alerts.",
    title: "Retail POS",
    fullName: "Desktop POS & Inventory System",
    description:
      "A desktop point-of-sale and inventory system for rice and feed retailers. Cashiers can check daily sales, review revenue trends, and see which products need restocking.",
    technologies: ["React", "TypeScript", "Electron", "Laravel", "SQLite"],
    category: "Desktop Application",
    tag: "Featured Case Study",
    status: "In Development",
    contribution:
      "React & TypeScript Desktop UI, Cashier/Inventory Workflows & SQLite/Laravel Integration",
    visualTheme: "desktop-ledger",
    featured: true,
    image: {
      src: "/images/rice-and-feeds-pos.png",
      alt: "Retail POS desktop overview showing sales metrics, revenue chart, and inventory status",
      fit: "contain",
      width: 1018,
      height: 521,
    },
    liveUrl: null,
    repoUrl: null,
    redirectUrl: null,
    caseStudyHref: "/projects/rice-and-feeds-pos",
  },
  {
    slug: "barangay-information-system",
    dashboardSummary: "I built the resident portal and staff dashboard.",
    selectedSummary:
      "I built the responsive Next.js portal for residents to find announcements and service advisories, along with the dashboard staff use to manage updates.",
    title: "Barangay Information System",
    fullName: "Community Information & Administrative Platform",
    description:
      "A web-based community information and administrative platform featuring a responsive Next.js interface, barangay announcements, public service advisories, and administrative dashboard workflows.",
    technologies: ["Next.js", "React", "TypeScript"],
    category: "Web Application",
    status: "In Development",
    contribution:
      "Next.js Interface, Administrative Dashboard & Responsive UI/UX Design",
    visualTheme: "records-system",
    featured: false,
    image: {
      src: "/images/barangay-information-system.png",
      width: 896,
      height: 504,
      alt: "Barangay Cebole community portal landing page and advisory overview",
    },
    liveUrl: null,
    repoUrl: null,
    redirectUrl: null,
  },
  {
    slug: "friday",
    dashboardSummary: "I prototyped a voice assistant with the Gemini Live API.",
    selectedSummary:
      "I designed desktop and mobile interfaces for FRIDAY and used the Gemini Live API to prototype voice commands.",
    title: "FRIDAY",
    fullName: null,
    description:
      "An experimental personal AI assistant concept exploring voice-oriented interaction across desktop and mobile interfaces.",
    technologies: ["Next.js", "TypeScript", "Gemini Live API", "SQLite"],
    category: "AI / Personal Project",
    status: "In Development",
    group: "previous",
    contribution: "Exploration Prototype & Interface Design",
    visualTheme: "voice-ai",
    featured: true,
    image: {
      src: "/images/friday.jpg",
      alt: "FRIDAY voice assistant dashboard with a central waveform, local time, weather, and task list",
      fit: "contain",
      width: 1920,
      height: 978,
    },
    liveUrl: null,
    repoUrl: null,
    redirectUrl: null,
  },
  {
    slug: "enebill",
    dashboardSummary: "I tested features, reported bugs, and helped with minor UI refinements.",
    title: "ENEbill",
    fullName: `${enebillExperience.context} · ${enebillExperience.duration}`,
    description: enebillExperience.responsibilities.join(" "),
    responsibilities: enebillExperience.responsibilities,
    technologies: ["React", "TypeScript", "Replit"],
    category: enebillExperience.context,
    tag: "QA & UI Testing",
    status: "Completed",
    contribution: enebillExperience.role,
    visualTheme: "records-system",
    featured: true,
    image: {
      src: "/images/enebill.jpg",
      alt: "ENEbill embedded network billing platform landing page and system overview preview",
      fit: "contain",
      width: 1024,
      height: 521,
    },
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
