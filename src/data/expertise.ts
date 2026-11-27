export type ExpertiseCategoryIconKey =
  | "development"
  | "system-admin"
  | "networking";

export interface ExpertiseCategory {
  id: ExpertiseCategoryIconKey;
  title: string;
  description: string;
  skills: readonly string[];
}

export interface TechnicalExpertiseData {
  heading: string;
  description: string;
  categories: readonly ExpertiseCategory[];
}

export const TECHNICAL_EXPERTISE: TechnicalExpertiseData = {
  heading: "Technical Expertise",
  description:
    "My technical interests and practical skills cover software development, system administration, and networking infrastructure.",
  categories: [
    {
      id: "development",
      title: "Full-Stack & AI Development",
      description:
        "Building web applications, backend systems, and AI-powered digital solutions.",
      skills: [
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "Laravel",
        "PHP",
        "MySQL",
        "REST API Integration",
        "AI Integration",
        "UI/UX Design",
      ],
    },
    {
      id: "system-admin",
      title: "System Administration",
      description:
        "Installing, configuring, and maintaining operating systems, servers, and applications.",
      skills: [
        "Windows Installation & Configuration",
        "Linux Installation & Configuration",
        "Server Setup & Configuration",
        "Application Installation & Configuration",
        "System Maintenance & Troubleshooting",
      ],
    },
    {
      id: "networking",
      title: "Networking & Infrastructure",
      description:
        "Setting up network connections, configuring infrastructure, and troubleshooting connectivity.",
      skills: [
        "Internet & Network Configuration",
        "Network Topology Design (Cisco Packet Tracer)",
        "Ethernet & Fiber-Optic Cabling",
        "Network Troubleshooting",
      ],
    },
  ],
};
