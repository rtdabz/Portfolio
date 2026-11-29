import type { ChatbotKnowledgeEntry, InquiryTypeOption } from "@/types/portfolio";

export const INQUIRY_TYPE_OPTIONS: readonly InquiryTypeOption[] = [
  "Project Collaboration",
  "Job Opportunity",
  "Freelance Work",
  "General Inquiry",
  "Other",
] as const;

export const CHATBOT_IDENTITY = {
  name: "Richie's Assistant",
  subtitle: "Richie's personal portfolio guide",
  launcherTooltip: "Chat with Richie's Assistant",
  inputPlaceholder: "Ask me about Richie...",
} as const;

export const LAUNCHER_WELCOME_MESSAGES: readonly string[] = [
  "Hi! I'm Richie's Assistant.",
  "Want to know more about Richie?",
  "Curious about his projects and skills?",
  "Need help getting in touch with Richie?",
  "I'm here to help. Ask me anything!",
] as const;

export const WELCOME_MESSAGE =
  "Hello! I'm Richie's Assistant. I can help you explore his projects, technical skills, background, and ways to get in touch. What would you like to know?";

export const UNKNOWN_FALLBACK_MESSAGE =
  "I'm not sure about that yet. I can help you explore Richie's background, projects, technical skills, or contact information. Which would you like to know?";

export const APPOINTMENT_SCHEDULING = {
  enabled: false,
  suggestion: "Schedule a meeting with Richie",
  status: "Coming soon",
  notice:
    "Meeting scheduling is still being implemented and integrated. Please contact Richie by email or start a contact inquiry in the meantime.",
} as const;

export const INITIAL_SUGGESTED_QUESTIONS: readonly string[] = [
  "Who is Richie Dadubo?",
  "What projects has Richie worked on?",
  "What technologies does Richie use?",
  "What does Richie know about networking?",
  "What tools does Richie use for design?",
  "How can I contact Richie?",
  APPOINTMENT_SCHEDULING.suggestion,
] as const;

export const CHATBOT_KNOWLEDGE_BASE: readonly ChatbotKnowledgeEntry[] = [
  {
    id: "project-wicars",
    priority: 3,
    minimumScore: 8,
    exactPhrases: [
      "tell me about wicars",
      "about wicars",
      "what is wicars",
      "tcc academic scheduling",
      "academic scheduling",
      "conflict detection",
      "scheduling recommendations",
    ],
    keywords: [
      { term: "wicars", weight: 14 },
      { term: "scheduling", weight: 6 },
      { term: "conflict", weight: 5 },
      { term: "capstone", weight: 5 },
    ],
    response:
      "WICARS (Web-Based Intelligent Conflict Detection and Recommendation System for Academic Scheduling) is an academic scheduling system currently In Development.\n\nIt focuses on detecting scheduling conflicts and providing scheduling recommendations to support better class scheduling decisions (rather than claiming full automation). Richie contributes to its Backend Development using Laravel, PHP, React, TypeScript, and MySQL.",
    followUps: [
      "What other projects has Richie worked on?",
      "What backend technologies does Richie use?",
      "How can I contact Richie?",
    ],
  },
  {
    id: "project-rice-feeds-pos",
    priority: 3,
    minimumScore: 8,
    exactPhrases: [
      "rice and feeds pos",
      "rice and feeds",
      "point of sale",
      "offline first",
      "inventory management",
      "retail and wholesale",
    ],
    keywords: [
      { term: "rice", weight: 8 },
      { term: "feeds", weight: 8 },
      { term: "pos", weight: 10 },
      { term: "electron", weight: 7 },
      { term: "inventory", weight: 6 },
      { term: "wholesale", weight: 6 },
    ],
    response:
      "Rice & Feeds POS is an offline-first desktop point-of-sale and inventory management system currently In Development.\n\nIt is designed to support daily retail and wholesale operations. Richie is handling Full-Stack Development using React, TypeScript, Vite, Electron, Laravel, and SQLite.",
    followUps: [
      "Tell me about WICARS.",
      "Tell me about Barangay Information System.",
      "What technologies does Richie use?",
    ],
  },
  {
    id: "project-barangay",
    priority: 3,
    minimumScore: 8,
    exactPhrases: [
      "barangay information system",
      "barangay records",
      "administrative operations",
      "information management platform",
    ],
    keywords: [
      { term: "barangay", weight: 14 },
      { term: "records", weight: 5 },
      { term: "administrative", weight: 5 },
    ],
    response:
      "Barangay Information System is a web-based information management platform currently In Development.\n\nIt is designed to organize barangay records and support administrative operations. Richie works on both Full-Stack Development and UI/UX Design for this project using Next.js, React, and TypeScript.",
    followUps: [
      "Tell me about FRIDAY.",
      "What tools does Richie use for design?",
      "What technologies does Richie use?",
    ],
  },
  {
    id: "project-friday",
    priority: 3,
    minimumScore: 8,
    exactPhrases: [
      "tell me about friday",
      "personal ai assistant",
      "ai assistant",
      "ai project",
      "voice interaction",
      "voice based interaction",
      "gemini live",
    ],
    keywords: [
      { term: "friday", weight: 14 },
      { term: "ai", weight: 7 },
      { term: "voice", weight: 6 },
      { term: "assistant", weight: 4 },
    ],
    response:
      "FRIDAY is a personal AI assistant concept currently In Development.\n\nIt is designed around voice-based interaction and a more natural desktop and mobile experience. Richie works on its Full-Stack Development and UI/UX Design using Next.js, TypeScript, and SQLite (with Gemini Live API exploration in the project stack).",
    followUps: [
      "What projects has Richie worked on?",
      "What technologies does Richie use?",
      "How can I contact Richie?",
    ],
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
      "Richie has hands-on experience in System Administration as an area of ongoing technical learning (with Full-Stack Development and UI/UX Design as his primary focus).\n\nHis System Administration skills include:\n• Windows Installation and Configuration\n• Linux Installation and Configuration\n• Server Installation and Setup\n• Application Installation and Configuration\n• System Maintenance\n• Basic Troubleshooting",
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
      "Richie has practical knowledge and growing hands-on skills in Networking & Infrastructure alongside his primary software development and UI/UX focus.\n\nHis networking areas include:\n• Internet and Network Configuration\n• Cisco Packet Tracer\n• Network Topology Design\n• Ethernet Cable Setup\n• Fiber-Optic Cable Setup\n• Network Connectivity Troubleshooting",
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
      "For Backend & Database work within Full-Stack Development, Richie uses PHP, Laravel, MySQL, SQLite, and REST API Integration.\n\nHe applies these skills in projects like WICARS (Backend Development with Laravel, PHP, and MySQL) and Rice & Feeds POS (Laravel and SQLite).",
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
      "Richie has worked on four main projects (all currently In Development):\n\n1. WICARS — Web-based academic scheduling conflict detection and recommendation system (Backend Development; Laravel, PHP, React, TypeScript, MySQL).\n2. Rice & Feeds POS — Offline-first desktop POS and inventory management system (Full-Stack Development; React, TypeScript, Vite, Electron, Laravel, SQLite).\n3. Barangay Information System — Web platform for organizing barangay records and administrative operations (Full-Stack & UI/UX; Next.js, React, TypeScript).\n4. FRIDAY — Personal AI assistant concept centered on voice interaction (Full-Stack & UI/UX; Next.js, TypeScript, SQLite).",
    followUps: [
      "Tell me about WICARS.",
      "Tell me about Rice & Feeds POS.",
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
      { term: "technologies", weight: 9 },
      { term: "technology", weight: 6 },
      { term: "skills", weight: 8 },
      { term: "stack", weight: 7 },
      { term: "toolkit", weight: 8 },
    ],
    response:
      "Richie's primary toolkit focuses on Full-Stack Development & UI/UX Design, alongside growing skills in systems and networking:\n\n• Full-Stack Development: HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS, PHP, Laravel, MySQL, SQLite, REST API Integration\n• System Administration: Windows & Linux installation/configuration, server setup, application configuration, maintenance, and basic troubleshooting\n• Networking & Infrastructure: Internet/network configuration, Cisco Packet Tracer, topology design, Ethernet & fiber-optic cabling, troubleshooting\n• Design & Technical Tools: Figma, AutoCAD, SketchUp, Replit",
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
      "his experience",
      "his journey",
    ],
    keywords: [
      { term: "who", weight: 5 },
      { term: "richie", weight: 4 },
      { term: "dadubo", weight: 6 },
      { term: "about", weight: 5 },
      { term: "background", weight: 8 },
      { term: "experience", weight: 7 },
      { term: "journey", weight: 7 },
      { term: "bio", weight: 8 },
    ],
    response:
      "Richie Dadubo is primarily pursuing Full-Stack Development and UI/UX Design, with broad curiosity and hands-on learning across software development, system administration, and computer networking.\n\nRather than claiming established corporate titles in every IT domain, he builds practical web and desktop applications while continuously developing his skills in configuring systems, designing interfaces, and understanding network infrastructure.",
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
      "Hello! Feel free to ask about Richie's background, his four projects, the technologies and tools he works with, or how to reach him.",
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
      "I can answer questions about:\n• Richie's background and direction\n• Projects (WICARS, Rice & Feeds POS, Barangay Information System, FRIDAY)\n• Full-Stack Development, System Administration, and Networking skills\n• Design & Technical Tools (Figma, AutoCAD, SketchUp)\n• Contact information",
    followUps: [
      "Who is Richie Dadubo?",
      "What projects has Richie worked on?",
      "How can I contact Richie?",
    ],
  },
] as const;
