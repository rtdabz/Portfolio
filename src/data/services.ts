import {
  Globe,
  Monitor,
  PenTool,
  Sparkles,
  Network,
  Server,
  type LucideIcon,
} from "lucide-react";

type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  icon: LucideIcon;
  summary: string;
  scope: string[];
  tools: string[];
  project?: string;
};

export const services: Service[] = [
  {
    slug: "web",
    shortTitle: "Web development",
    tools: ["React", "Next.js", "Laravel", "MySQL"],
    icon: Globe,
    title: "Web Application Development",
    summary:
      "Responsive portals, dashboards and backend APIs for managing records and schedules.",
    scope: [
      "Map the tasks that visitors and administrators need to complete.",
      "Build responsive React or Next.js screens and connect them to data.",
      "Implement Laravel APIs, database tables and validation rules.",
    ],
    project: "barangay-information-system",
  },
  {
    slug: "desktop",
    shortTitle: "Desktop apps",
    tools: ["Electron", "React", "TypeScript", "SQLite"],
    icon: Monitor,
    title: "Desktop Application Development",
    summary:
      "Electron apps with local SQLite storage for offline sales and inventory workflows.",
    scope: [
      "Design cashier screens for recording sales and checking stock.",
      "Build the desktop interface with React and TypeScript.",
      "Store records locally so the workflow can continue offline.",
    ],
    project: "rice-and-feeds-pos",
  },
  {
    slug: "design",
    shortTitle: "UI/UX design",
    tools: ["Figma"],
    icon: PenTool,
    title: "UI/UX Design",
    summary:
      "Wireframes, interactive Figma prototypes and usable layouts for web and desktop.",
    scope: [
      "Outline the steps in a common task and sketch the screens in Figma.",
      "Prototype navigation, forms and dashboard layouts.",
      "Review spacing, hierarchy and component consistency against the working interface.",
    ],
    project: "enebill",
  },
  {
    slug: "ai",
    shortTitle: "AI integration",
    tools: ["Claude", "Codex", "Gemini Live API"],
    icon: Sparkles,
    title: "AI-Assisted Development & Integration",
    summary:
      "AI-assisted coding and debugging, plus prototypes that connect to APIs such as Gemini Live.",
    scope: [
      "Use tools such as Claude, Gemini and Codex to explore implementation options.",
      "Review suggested code and test it against the intended behavior.",
      "Prototype a voice interaction using the Gemini Live API. My work in this area is experimental.",
    ],
    project: "friday",
  },
  {
    slug: "networking",
    shortTitle: "Networking",
    tools: ["Cisco Packet Tracer", "Ethernet", "Fiber cabling"],
    icon: Network,
    title: "Networking Setup & Configuration",
    summary:
      "Small network layouts in Cisco Packet Tracer, cabling and connectivity troubleshooting.",
    scope: [
      "Model a small network in Cisco Packet Tracer before setup.",
      "Help with Ethernet and fiber cabling.",
      "Check device connections and isolate basic connectivity issues.",
    ],
  },
  {
    slug: "systems",
    shortTitle: "System setup",
    tools: ["Windows", "Linux"],
    icon: Server,
    title: "System Administration & Setup",
    summary:
      "Windows and Linux installation, server configuration and development environment setup.",
    scope: [
      "Install Windows or Linux and set up applications.",
      "Configure a development environment and local server.",
      "Troubleshoot installation problems and help with basic maintenance.",
    ],
  },
];
