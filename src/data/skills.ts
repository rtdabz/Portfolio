import type { SkillCategoryItem } from "@/types/portfolio";

export interface SkillsHeaderData {
  eyebrow: string;
  heading: string;
  description: string;
}

export const SKILLS_HEADER: SkillsHeaderData = {
  eyebrow: "MY TECHNICAL TOOLKIT",
  heading: "Technologies & tools I work with.",
  description:
    "From building digital applications to configuring systems and exploring network infrastructure, these are the technologies and tools I've learned and worked with.",
};

export const SKILL_CATEGORIES: readonly SkillCategoryItem[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    description:
      "Technologies used to build responsive and interactive user interfaces.",
    tier: "primary",
    skills: [
      { name: "HTML", logo: "html" },
      { name: "CSS", logo: "css" },
      { name: "JavaScript", logo: "javascript" },
      { name: "TypeScript", logo: "typescript" },
      { name: "React", logo: "react" },
      { name: "Next.js", logo: "nextjs" },
      { name: "Tailwind CSS", logo: "tailwind" },
    ],
  },
  {
    id: "backend",
    title: "Backend & Database",
    description:
      "Technologies used for server-side development, APIs, and data management.",
    tier: "primary",
    skills: [
      { name: "PHP" },
      { name: "Laravel", logo: "laravel" },
      { name: "MySQL" },
      { name: "SQLite" },
      { name: "REST API Integration" },
    ],
  },
  {
    id: "systems",
    title: "System Administration",
    description:
      "Knowledge and practical skills related to operating systems, server environments, and system configuration.",
    tier: "secondary",
    skills: [
      { name: "Windows", logo: "windows" },
      { name: "Linux" },
      { name: "Server Installation & Setup" },
      { name: "Application Configuration" },
      { name: "System Maintenance" },
      { name: "Basic Troubleshooting" },
    ],
  },
  {
    id: "networking",
    title: "Networking & Infrastructure",
    description:
      "Technical skills related to network configuration, connectivity, and infrastructure.",
    tier: "secondary",
    skills: [
      { name: "Cisco Packet Tracer" },
      { name: "Network Configuration" },
      { name: "Network Topology Design" },
      { name: "Ethernet Cabling" },
      { name: "Fiber-Optic Cabling" },
      { name: "Network Troubleshooting" },
    ],
  },
  {
    id: "design-tools",
    title: "Design & Technical Tools",
    description:
      "Tools used for interface design, technical drafting, 3D modeling, and cloud development.",
    tier: "secondary",
    skills: [
      { name: "Figma", logo: "figma" },
      { name: "AutoCAD" },
      { name: "SketchUp" },
      { name: "Replit", logo: "replit" },
    ],
  },
] as const;
