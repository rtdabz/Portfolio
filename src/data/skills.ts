import type { SkillCategoryItem } from "@/types/portfolio";

export interface SkillsHeaderData {
  eyebrow: string;
  heading: string;
  description: string;
}

export const SKILLS_HEADER: SkillsHeaderData = {
  eyebrow: "TECHNICAL SKILLS",
  heading: "Skills across software, design, and IT.",
  description:
    "Tools I use in software projects and technical skills I’ve developed through hands-on practice.",
};

export const SKILL_CATEGORIES: readonly SkillCategoryItem[] = [
  {
    id: "development",
    title: "Software Development",
    description:
      "Building web and desktop interfaces, backend APIs, and relational databases.",
    tier: "primary",
    projectsUsedIn: [
      "Rice & Feeds POS",
      "Barangay Information System",
      "TCC Academic Scheduling (WICARS)",
    ],
    skills: [
      { name: "React", logo: "react" },
      { name: "Next.js", logo: "nextjs" },
      { name: "TypeScript", logo: "typescript" },
      { name: "Tailwind CSS", logo: "tailwind" },
      { name: "Laravel", logo: "laravel" },
      { name: "PHP" },
      { name: "MySQL" },
      { name: "SQLite" },
    ],
  },
  {
    id: "design",
    title: "UI/UX Design",
    description:
      "Wireframing application workflows and designing clear, responsive interfaces.",
    tier: "primary",
    projectsUsedIn: [
      "Rice & Feeds POS",
      "Barangay Information System",
      "Portfolio",
    ],
    skills: [
      { name: "Figma", logo: "figma" },
      { name: "Interface Design" },
      { name: "Responsive Design" },
      { name: "User Experience" },
    ],
  },
  {
    id: "ai-development",
    title: "AI-Assisted Development",
    description:
      "I use AI to help build, analyze, debug, and improve applications. I review its suggestions and use my programming knowledge to make the final decisions.",
    tier: "primary",
    skills: [
      {
        name: "Claude",
        detail: "Coding, system development, debugging, and code review.",
      },
      {
        name: "OpenAI Codex",
        detail: "Implementation, code analysis, debugging, and development tasks.",
      },
      {
        name: "Google Gemini",
        detail: "Programming, problem-solving, research, and development support.",
      },
    ],
  },
  {
    id: "networking",
    title: "Networking",
    description:
      "Hands-on practice with network topology, cabling, and connectivity troubleshooting.",
    tier: "secondary",
    skills: [
      { name: "Network Configuration" },
      { name: "Cisco Packet Tracer" },
      { name: "Ethernet & Fiber-Optic Cable Setup" },
      { name: "Internet Connectivity Configuration" },
    ],
  },
  {
    id: "systems",
    title: "System Administration",
    description:
      "Practical experience setting up operating systems, servers, and applications.",
    tier: "secondary",
    skills: [
      { name: "Windows & Linux Installation" },
      { name: "Server Setup & Configuration" },
      { name: "Application Installation & Configuration" },
      { name: "Basic System Maintenance" },
    ],
  },
  {
    id: "infrastructure",
    title: "IT Infrastructure & Support",
    description:
      "Foundational practice with hardware and software setup, configuration, and troubleshooting.",
    tier: "secondary",
    skills: [
      { name: "Hardware & Software Setup" },
      { name: "System Troubleshooting" },
      { name: "Technical Configuration" },
      { name: "Infrastructure Fundamentals" },
    ],
  },
  {
    id: "tools",
    title: "Developer Tools",
    description:
      "Version control, repository hosting, and collaborative coding.",
    tier: "secondary",
    projectsUsedIn: ["TaskFlow", "ENEbill", "GitHub Repositories"],
    skills: [
      { name: "Git", logo: "git" },
      { name: "GitHub", logo: "github" },
      { name: "Replit", logo: "replit" },
    ],
  },
] as const;
