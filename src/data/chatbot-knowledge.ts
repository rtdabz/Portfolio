import { PROJECTS } from "./projects";
import { services } from "./services";
import { TOOL_GROUPS } from "./skills";
import type { ChatbotKnowledgeEntry, InquiryTypeOption } from "@/types/portfolio";

export const INQUIRY_TYPE_OPTIONS: readonly InquiryTypeOption[] = [
  "Project Collaboration",
  "Job Opportunity",
  "Freelance Work",
  "General Inquiry",
  "Other",
] as const;

export const CHATBOT_IDENTITY = {
  name: "Richie's Digital Assistant",
  subtitle: "Projects & Portfolio Guide",
  launcherTooltip: "Chat with Richie's Digital Assistant",
  inputPlaceholder: "Ask about Richie…",
} as const;

export const LAUNCHER_WELCOME_MESSAGES: readonly string[] = [
  "Hi! I'm Richie's Assistant.",
  "Want to know more about Richie?",
  "Curious about his projects and skills?",
  "Need help getting in touch with Richie?",
  "I'm here to help. Ask me anything!",
] as const;

export const WELCOME_MESSAGE = {
  greeting: "Hi there!",
  highlight: "Nice to meet you.",
  description:
    "I'm Richie's AI Assistant. I can help you discover his work, explore his projects, and learn more about his journey in technology.",
} as const;

export const UNKNOWN_FALLBACK_MESSAGE =
  "I'm not sure about that yet. I can help you explore Richie's background, projects, technical skills, or contact information. Which would you like to know?";

export const APPOINTMENT_SCHEDULING = {
  enabled: false,
  suggestion: "Schedule a meeting with Richie",
  status: "Coming soon",
  notice:
    "Meeting scheduling is still being implemented and integrated. Please contact Richie by email or start a contact inquiry in the meantime.",
} as const;

export const CHAT_TOPICS = [
  { id: "about", label: "About Richie", question: "Who is Richie Dadubo?" },
  { id: "projects", label: "Projects", question: "What projects has Richie worked on?" },
  { id: "tech", label: "Tech stack", question: "What technologies does Richie use?" },
  { id: "network", label: "Networking", question: "What does Richie know about networking?" },
  { id: "design", label: "Design tools", question: "What tools does Richie use for design?" },
  { id: "contact", label: "Get in touch", question: "How can I contact Richie?" },
] as const;

export const INITIAL_SUGGESTED_QUESTIONS: readonly string[] = [
  ...CHAT_TOPICS.map((topic) => topic.question),
  ...(APPOINTMENT_SCHEDULING.enabled ? [APPOINTMENT_SCHEDULING.suggestion] : []),
];

export const PORTFOLIO_QUESTIONS = [
  "What projects has Richie developed?",
  "What services does he offer?",
  "What technologies does he use?",
  "Tell me about his background.",
  "What experience does he have?",
  "How can I contact him?",
] as const;

const projectAliases: Record<string, string[]> = {
  "tcc-academic-scheduling": ["WICARS", "TCCSched", "TCC Sched", "academic scheduling", "capstone", "conflict detection", "scheduling recommendations"],
  "rice-and-feeds-pos": ["rice and feeds", "rice feeds", "rice", "POS", "retail pos", "inventory management"],
  "barangay-information-system": ["barangay", "barangay system"],
  friday: ["voice assistant"],
};

const serviceAliases: Record<string, string[]> = {
  web: ["web development", "web apps"],
  desktop: ["desktop development", "desktop apps"],
  design: ["design services"],
  ai: ["AI integration", "AI assisted development"],
  networking: ["network setup", "networking setup"],
  systems: ["IT support", "system setup"],
};

export const CHATBOT_KNOWLEDGE_BASE: readonly ChatbotKnowledgeEntry[] = [
  ...PROJECTS.map((project) => ({
    id: "project-" + project.slug,
    priority: 4,
    exactPhrases: [project.title, ...(projectAliases[project.slug] ?? [])],
    keywords: [],
    response: [
      project.title + " (" + project.status + ")",
      project.description,
      ...(project.contribution ? ["Richie’s role — " + project.contribution] : []),
      "Technologies — " + project.technologies.join(", "),
    ].join("\n\n"),
    followUps: ["What other projects has Richie worked on?", "How can I contact Richie?"],
    links: [{
      platform: "website" as const,
      label: project.caseStudyHref ? "Read case study" : project.featured ? "View project" : "Explore projects",
      href: project.caseStudyHref ?? (project.featured ? "/projects/" + project.slug : "/projects"),
    }],
  })),
  ...services.map(service => ({
    id: "service-" + service.slug,
    priority: 3,
    exactPhrases: [service.title, ...(serviceAliases[service.slug] ?? [])],
    keywords: [],
    response: service.title + "\n\n" + service.summary,
    followUps: ["What services does he offer?", "How can I contact him?"],
  })),
  {
    id: "services",
    priority: 2,
    exactPhrases: ["what does he offer", "what can richie do", "what does richie offer"],
    keywords: [{ term: "services", weight: 10 }, { term: "service", weight: 7 }],
    response: "Richie offers these services\n\n" +
      services.map(service => "• " + (service.slug === "systems" ? "System Administration & IT Support" : service.title)).join("\n"),
    followUps: ["Web application development", "AI integration", "How can I contact him?"],
  },
  {
    id: "unpublished",
    priority: 4,
    exactPhrases: ["how many years", "years of experience", "hourly rate", "how much", "salary", "pricing", "rates", "availability"],
    keywords: [],
    response: "I don’t have that detail in Richie’s portfolio. You can ask him directly.",
    followUps: ["How can I contact him?"],
  },
  {
    id: "experience",
    priority: 3,
    exactPhrases: ["his experience", "client work", "work history"],
    keywords: [{ term: "experience", weight: 10 }, { term: "clients", weight: 8 }],
    response: "Richie supported ENEbill for six days as a Software QA & UI Testing Assistant. He tested features, reported bugs, and helped with minor UI refinements. His project work also includes a desktop point-of-sale system and a team capstone on academic scheduling.",
    followUps: ["Tell me about ENEbill.", "Tell me about TCCSched."],
  },
  {
    id: "tools",
    priority: 3,
    exactPhrases: ["developer tools", "ai tools", "ai development tools", "development tools"],
    keywords: ["Codex", "Gemini", "Claude", "Git", "Postman", "VS Code"].map(term => ({ term, weight: 9 })),
    response: TOOL_GROUPS.filter(group => group.title.includes("Tools"))
      .map(group => group.title + " — " + group.tools.join(", ")).join("\n"),
    followUps: ["What tools does Richie use for design?", "AI integration"],
  },
  {
    id: "assistant",
    priority: 3,
    exactPhrases: ["who are you", "are you richie", "are you ai", "are you an ai"],
    keywords: [],
    response: "I'm Richie's virtual portfolio assistant. I use rule-based replies drawn from his portfolio. I can also help you reach him directly.",
    followUps: PORTFOLIO_QUESTIONS.slice(0, 3),
  },
  {
    id: "tools-design",
    priority: 3,
    minimumScore: 6,
    exactPhrases: [
      "what tools does richie use for design",
      "what tools does richie use",
      "design tools",
      "technical tools",
      "development tools",
      "3d modeling",
      "technical drafting",
      "computer aided design",
    ],
    keywords: [
      { term: "figma", weight: 12 },
      { term: "autocad", weight: 12 },
      { term: "sketchup", weight: 12 },
      { term: "replit", weight: 9 },
      { term: "cad", weight: 9 },
      { term: "wireframing", weight: 8 },
      { term: "prototyping", weight: 8 },
      { term: "drafting", weight: 8 },
      { term: "design", weight: 5 },
      { term: "tools", weight: 4 },
    ],
    response:
      "For design, technical drafting, and cloud development, Richie uses:\n• Figma — Interface Design, Wireframing, and Prototyping\n• AutoCAD — Technical Drafting and Computer-Aided Design\n• SketchUp — 3D Modeling and Visualization\n• Replit — Cloud IDE and Development Environment",
    followUps: [
      "Who is Richie Dadubo?",
      "What technologies does Richie use?",
      "What projects has Richie worked on?",
    ],
  },
  {
    id: "skills-linux",
    priority: 3,
    minimumScore: 8,
    exactPhrases: ["know linux", "use linux", "linux installation"],
    keywords: [{ term: "linux", weight: 12 }],
    response:
      "Yes — Linux installation and configuration are among Richie's technical skills and areas of practical experience.\n\nWithin System Administration, he also works with Windows Installation and Configuration, Server Installation and Setup, Application Installation and Configuration, System Maintenance, and Basic Troubleshooting, while continuing to build his knowledge across IT.",
    followUps: [
      "What does Richie know about networking?",
      "What technologies does Richie use?",
      "Who is Richie Dadubo?",
    ],
  },
  {
    id: "skills-windows-sysadmin",
    priority: 3,
    minimumScore: 6,
    exactPhrases: [
      "system administration",
      "server setup",
      "server installation",
      "application configuration",
      "system maintenance",
      "windows installation",
    ],
    keywords: [
      { term: "windows", weight: 9 },
      { term: "server", weight: 7 },
      { term: "servers", weight: 7 },
      { term: "sysadmin", weight: 10 },
      { term: "administration", weight: 6 },
      { term: "maintenance", weight: 6 },
      { term: "operating", weight: 5 },
    ],
    response:
      "Richie has practiced Windows and Linux installation, server setup, application configuration, basic system maintenance, and troubleshooting as part of his IT learning.",
    followUps: [
      "What does Richie know about networking?",
      "What technologies does Richie use?",
      "How can I contact Richie?",
    ],
  },
  {
    id: "skills-networking",
    priority: 3,
    minimumScore: 6,
    exactPhrases: [
      "know about networking",
      "computer networking",
      "network infrastructure",
      "cisco packet tracer",
      "packet tracer",
      "network topology",
      "ethernet cable",
      "fiber optic",
      "network troubleshooting",
      "network configuration",
    ],
    keywords: [
      { term: "networking", weight: 11 },
      { term: "network", weight: 8 },
      { term: "cisco", weight: 10 },
      { term: "topology", weight: 9 },
      { term: "ethernet", weight: 10 },
      { term: "fiber", weight: 9 },
      { term: "cabling", weight: 9 },
      { term: "infrastructure", weight: 7 },
      { term: "internet", weight: 6 },
    ],
    response:
      "Richie has hands-on practice configuring networks and internet connectivity, simulating network topologies with Cisco Packet Tracer, setting up Ethernet and fiber-optic cabling, and troubleshooting connectivity.",
    followUps: [
      "Does Richie know Linux?",
      "What technologies does Richie use?",
      "What projects has Richie worked on?",
    ],
  },
  {
    id: "skills-programming-languages",
    priority: 3,
    minimumScore: 8,
    exactPhrases: [
      "programming languages",
      "coding languages",
      "languages does richie",
      "languages he knows",
    ],
    keywords: [
      { term: "languages", weight: 9 },
      { term: "programming", weight: 6 },
    ],
    response:
      "In Full-Stack Development, Richie works with JavaScript, TypeScript, and PHP as programming languages, along with HTML, CSS, and SQL databases (MySQL and SQLite).\n\nHe pairs these with frameworks and tools such as React, Next.js, Tailwind CSS, Laravel, and REST API Integration.",
    followUps: [
      "What technologies does Richie use?",
      "What projects has Richie worked on?",
      "What tools does Richie use for design?",
    ],
  },
  {
    id: "skills-backend",
    priority: 3,
    minimumScore: 7,
    exactPhrases: ["backend technologies", "backend development", "rest api", "api integration"],
    keywords: [
      { term: "backend", weight: 9 },
      { term: "laravel", weight: 10 },
      { term: "php", weight: 10 },
      { term: "mysql", weight: 10 },
      { term: "sqlite", weight: 10 },
      { term: "database", weight: 7 },
      { term: "databases", weight: 7 },
      { term: "api", weight: 6 },
    ],
    response:
      "For Backend & Database work within Full-Stack Development, Richie uses PHP, Laravel, MySQL, SQLite, and REST API Integration.\n\nHe applies these skills in projects like WICARS (Backend Development with Laravel, PHP, and MySQL) and Retail POS (Laravel and SQLite).",
    followUps: [
      "Tell me about WICARS.",
      "What frontend technologies does Richie use?",
      "What projects has Richie worked on?",
    ],
  },
  {
    id: "skills-frontend",
    priority: 3,
    minimumScore: 7,
    exactPhrases: ["frontend technologies", "frontend development", "tailwind css", "next js"],
    keywords: [
      { term: "frontend", weight: 9 },
      { term: "react", weight: 9 },
      { term: "nextjs", weight: 9 },
      { term: "typescript", weight: 8 },
      { term: "javascript", weight: 8 },
      { term: "tailwind", weight: 9 },
      { term: "html", weight: 8 },
      { term: "css", weight: 8 },
      { term: "ui", weight: 5 },
      { term: "ux", weight: 5 },
    ],
    response:
      "For Frontend Development and UI/UX work, Richie uses HTML, CSS, JavaScript, TypeScript, React, Next.js, and Tailwind CSS — paired with Figma for interface design, wireframing, and prototyping.",
    followUps: [
      "What backend technologies does Richie use?",
      "What tools does Richie use for design?",
      "What projects has Richie worked on?",
    ],
  },
  {
    id: "projects-overview",
    priority: 2,
    minimumScore: 6,
    exactPhrases: [
      "what projects has richie worked on",
      "projects has richie",
      "his projects",
      "selected work",
      "portfolio projects",
      "has richie built",
      "did richie build",
      "worked on",
    ],
    keywords: [
      { term: "projects", weight: 9 },
      { term: "project", weight: 7 },
      { term: "built", weight: 7 },
      { term: "applications", weight: 6 },
      { term: "work", weight: 4 },
    ],
    response:
      "Richie’s projects include " + PROJECTS.map(project => project.title).join(", ") +
      ".\n\nAsk me about any of them by name for details and technologies.",
    followUps: [
      "Tell me about WICARS.",
      "Tell me about Retail POS.",
      "Tell me about FRIDAY.",
    ],
  },
  {
    id: "skills-overview",
    priority: 2,
    minimumScore: 6,
    exactPhrases: [
      "what technologies does richie use",
      "technologies does richie",
      "tech stack",
      "technical toolkit",
      "technical skills",
      "what skills",
    ],
    keywords: [
      { term: "frameworks", weight: 9 },
      { term: "technologies", weight: 9 },
      { term: "technology", weight: 6 },
      { term: "skills", weight: 8 },
      { term: "stack", weight: 7 },
      { term: "toolkit", weight: 8 },
    ],
    response:
      TOOL_GROUPS.map(group => group.title + " — " + group.tools.join(", ")).join("\n") +
      "\n\nHe also works with Windows, Linux and Cisco Packet Tracer.",
    followUps: [
      "What does Richie know about networking?",
      "Does Richie know Linux?",
      "What tools does Richie use for design?",
    ],
  },
  {
    id: "about-richie",
    priority: 2,
    minimumScore: 6,
    exactPhrases: [
      "who is richie dadubo",
      "who is richie",
      "about richie",
      "tell me about him",
      "richie background",
      "his background",
      "education",
      "college",
      "school",
      "study",
      "studying",
      "BSIT",
      "his journey",
    ],
    keywords: [
      { term: "who", weight: 5 },
      { term: "richie", weight: 4 },
      { term: "dadubo", weight: 6 },
      { term: "about", weight: 5 },
      { term: "background", weight: 8 },

      { term: "journey", weight: 7 },
      { term: "bio", weight: 8 },
    ],
    response:
      "Richie Dadubo is a BSIT student at Tagoloan Community College, AI-assisted software developer, and UI/UX designer. He uses AI tools to help build and debug web and desktop applications. He also has hands-on experience configuring networks, setting up systems and applications, and troubleshooting IT issues.",
    followUps: [
      "What projects has Richie worked on?",
      "What technologies does Richie use?",
      "How can I contact Richie?",
    ],
  },
  {
    id: "contact-richie",
    priority: 3,
    minimumScore: 6,
    exactPhrases: [
      "how can i contact richie",
      "can i contact richie",
      "i want to work with richie",
      "work with richie",
      "can i send richie a message",
      "send richie a message",
      "send a message",
      "i have a project proposal",
      "project proposal",
      "interested in collaborating",
      "work together",
      "submit an inquiry",
      "send an inquiry",
      "get in touch",
      "reach richie",
      "contact richie",
      "contact information",
      "email address",
    ],
    keywords: [
      { term: "facebook", weight: 10 },
      { term: "whatsapp", weight: 10 },
      { term: "contact", weight: 10 },
      { term: "proposal", weight: 11 },
      { term: "collaborating", weight: 10 },
      { term: "collaborate", weight: 9 },
      { term: "collaboration", weight: 9 },
      { term: "inquiry", weight: 10 },
      { term: "email", weight: 9 },
      { term: "github", weight: 9 },
      { term: "linkedin", weight: 9 },
      { term: "reach", weight: 7 },
      { term: "message", weight: 8 },
      { term: "hire", weight: 8 },
      { term: "freelance", weight: 8 },
      { term: "social", weight: 6 },
    ],
    response: "",
    includeConfiguredLinks: true,
    offerInquiry: true,
    offerAppointment: true,
    followUps: [
      "Schedule a meeting with Richie",
      "What projects has Richie worked on?",
      "Who is Richie Dadubo?",
    ],
  },
  {
    id: "appointment-scheduling",
    priority: 95,
    minimumScore: 10,
    exactPhrases: [
      "schedule a meeting with richie",
      "schedule a meeting",
      "book an appointment",
      "schedule an appointment",
      "request an appointment",
      "request a meeting",
      "set a meeting",
      "book a call",
      "meet with richie",
    ],
    keywords: [
      { term: "appointment", weight: 14 },
      { term: "schedule", weight: 12 },
      { term: "meeting", weight: 12 },
      { term: "book", weight: 10 },
      { term: "calendar", weight: 10 },
      { term: "consultation", weight: 10 },
      { term: "reschedule", weight: 12 },
      { term: "slot", weight: 9 },
      { term: "availability", weight: 9 },
      { term: "google meet", weight: 12 },
      { term: "face to face", weight: 11 },
      { term: "call", weight: 7 },
    ],
    response: APPOINTMENT_SCHEDULING.enabled
      ? "I can help you request and schedule an appointment with Richie!\n\n" +
        "Here is how the appointment workflow works:\n" +
        "1. Share your contact details and preferred meeting purpose so Richie can review and approve your request via email.\n" +
        "2. Once approved, you'll receive an email link to continue scheduling right here — either an Online Session (with an auto-generated Google Meet link or another platform) or a Face-to-Face Session with an agreed meeting location."
      : APPOINTMENT_SCHEDULING.notice,
    offerInquiry: !APPOINTMENT_SCHEDULING.enabled,
    offerAppointment: true,
    followUps: [
      "How can I contact Richie?",
      "What projects has Richie worked on?",
    ],
  },
  {
    id: "greeting",
    priority: 1,
    minimumScore: 5,
    exactPhrases: ["good morning", "good afternoon", "good evening"],
    keywords: [
      { term: "hello", weight: 6 },
      { term: "hi", weight: 6 },
      { term: "hey", weight: 6 },
    ],
    response:
      "Hello! I'm Richie's portfolio assistant. Feel free to ask about Richie's background, his projects and services, the technologies and tools he works with, or how to reach him.",
    followUps: [
      "Who is Richie Dadubo?",
      "What projects has Richie worked on?",
      "What technologies does Richie use?",
    ],
  },
  {
    id: "thanks",
    priority: 1,
    minimumScore: 5,
    exactPhrases: ["thank you", "thanks a lot"],
    keywords: [
      { term: "thanks", weight: 7 },
      { term: "thank", weight: 6 },
    ],
    response:
      "You're welcome! Let me know if you'd like to explore any of Richie's projects, technical skills, or contact channels.",
    followUps: [
      "What projects has Richie worked on?",
      "How can I contact Richie?",
    ],
  },
  {
    id: "help",
    priority: 1,
    minimumScore: 5,
    exactPhrases: ["what can you do", "what can i ask"],
    keywords: [
      { term: "help", weight: 7 },
      { term: "topics", weight: 6 },
      { term: "options", weight: 6 },
    ],
    response:
      "I can answer questions about:\n• Richie's background and direction\n• Projects and services\n• Full-Stack Development, System Administration, and Networking skills\n• Design & Technical Tools (Figma, AutoCAD, SketchUp)\n• Contact information",
    followUps: [
      "Who is Richie Dadubo?",
      "What projects has Richie worked on?",
      "How can I contact Richie?",
    ],
  },
] as const;
