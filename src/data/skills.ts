import { CodeXml, Network, PenTool, Server, Sparkles, Terminal } from "lucide-react";

export const TOOL_GROUPS = [
  {
    title: "Software Development",
    icon: CodeXml,
    tools: [
      "HTML",
      "CSS",
      "JavaScript",
      "Vite",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Bootstrap",
      "Node.js",
      "Electron",
      "PHP",
      "Laravel",
      "MySQL",
      "SQLite",
    ],
  },
  {
    title: "Developer Tools",
    icon: Terminal,
    tools: ["Git", "GitHub", "Replit", "VS Code", "Antigravity", "Postman"],
  },
  {
    title: "Design & Modeling",
    icon: PenTool,
    tools: ["Figma", "AutoCAD", "SketchUp"],
    workflows: true,
  },
  {
    title: "AI Tools & Assistants",
    icon: Sparkles,
    tools: ["Claude", "Codex", "Gemini"],
  },
] as const;

export const IT_SKILLS = [
  {
    title: "Networking & Infrastructure",
    icon: Network,
    tasks: [
      "Network simulation in Cisco Packet Tracer",
      "Ethernet setup",
      "Fiber cabling",
      "Connectivity troubleshooting",
    ],
  },
  {
    title: "System Administration & IT Support",
    icon: Server,
    tasks: [
      "Windows and Linux installation",
      "Server configuration and system maintenance",
      "Hardware setup",
      "Application installation and configuration",
      "Hardware and software troubleshooting",
    ],
  },
] as const;
