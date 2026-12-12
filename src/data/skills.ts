import { Network, Server, Wrench } from "lucide-react";

export const TOOL_GROUPS = [
  {
    title: "Software Development",
    tools: [
      "HTML", "CSS", "JavaScript", "Vite",
      "TypeScript", "React", "Next.js",
      "Tailwind CSS", "Bootstrap", "Node.js",
      "PHP", "Laravel", "MySQL", "SQLite",
    ],
  },
  {
    title: "Developer Tools",
    tools: ["Git", "GitHub", "Replit", "VS Code", "Antigravity", "Postman"],
  },
  { title: "Design & Modeling", tools: ["Figma", "AutoCAD", "SketchUp"] },
  { title: "AI Assistants", tools: ["Claude", "Codex", "Gemini"] },
] as const;

export const IT_SKILLS = [
  {
    title: "Networking",
    icon: Network,
    tasks: ["Network simulation in Cisco Packet Tracer", "Ethernet and fiber cabling", "Connectivity troubleshooting"],
  },
  {
    title: "System Administration",
    icon: Server,
    tasks: ["Windows and Linux installation", "Server configuration", "System maintenance"],
  },
  {
    title: "IT Infrastructure & Support",
    icon: Wrench,
    tasks: ["Hardware setup", "Application installation and setup", "Hardware and software troubleshooting"],
  },
] as const;
