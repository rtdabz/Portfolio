export interface ResumeProjectEntry {
  title: string;
  badge: string;
  meta: string;
  bullets: readonly string[];
}

export interface ResumeData {
  pdfHref: string;
  downloadName: string;
  atsPdfHref: string;
  photo: {
    src: string;
    alt: string;
  };
  firstName: string;
  restName: string;
  headline: string;
  contact: {
    phone: string;
    email: string;
    location: string;
  };
  education: {
    period: string;
    institution: string;
    degree: string;
  };
  skills: readonly string[];
  languages: readonly string[];
  profile: string;
  projects: readonly ResumeProjectEntry[];
  training: readonly { title: string; details: string }[];
  involvement: readonly string[];
}

export const automotiveCredential = {
  title: "Automotive Servicing NC I",
  details: "TESDA · August 27, 2023",
};

export const RESUME_DATA: ResumeData = {
  pdfHref: "/resume/Richie-Dadubo-Resume.pdf",
  downloadName: "Richie-Dadubo-Resume.pdf",
  atsPdfHref: "/resume/Richie-Dadubo-Resume-ATS.pdf",
  photo: {
    src: "/images/richie-portrait.webp",
    alt: "Richie Tampoy Dadubo portrait",
  },
  firstName: "RICHIE",
  restName: "TAMPOY DADUBO",
  headline: "IT Student | IT Enthusiast",
  contact: {
    phone: "+63-985-189-3711",
    email: "daduborichie.13@gmail.com",
    location: "Cebole, Quezon, Bukidnon",
  },
  education: {
    period: "2023 - Present",
    institution: "TAGOLOAN COMMUNITY COLLEGE",
    degree: "Bachelor of Science in Information Technology",
  },
  skills: [
    "Web & Desktop Development",
    "Database Management",
    "Networking",
    "System Administration",
    "AI Tools",
  ],
  languages: ["English", "Tagalog", "Bisaya"],
  profile:
    "An Information Technology student at Tagoloan Community College with an interest in software development and IT technologies. Enjoys learning new skills, building projects, and solving technical problems. Open to exploring different areas of IT while gaining knowledge and experience in a professional environment.",
  projects: [
    {
      title: "TCCSched – Academic Scheduling System",
      badge: "Capstone Project",
      meta: "React, TypeScript, Laravel & MySQL",
      bullets: [
        "A web-based system for managing academic schedules and detecting conflicts.",
      ],
    },
    {
      title: "Retail POS",
      badge: "Personal Project",
      meta: "React, TypeScript, Node.js, SQLite & Electron",
      bullets: [
        "A desktop-based point-of-sale system for managing retail sales and inventory.",
      ],
    },
    {
      title: "Discover Quezon – Quezon, Bukidnon",
      badge: "Personal Project",
      meta: "Next.js",
      bullets: ["A website showcasing local destinations, culture, and heritage."],
    },
  ],
  training: [
    {
      title: "Getting Started with Cisco Packet Tracer",
      details: "Cisco Networking Academy · January 30, 2026",
    },
    {
      title: "Intellectual Property Strategy: Protection and Registration Essentials",
      details: "DICT – Cordillera Administrative Region · April 21, 2026",
    },
    {
      title: "PNPKI for Everyone",
      details: "DICT – CALABARZON Regional Office · April 22, 2026",
    },
    {
      title: "Cyber Security: Protection of Computer Systems and Data from Digital Threats",
      details: "Online Webinar · April 29, 2026",
    },
    automotiveCredential,
  ],
  involvement: [
    "Attended academic webinars as part of coursework and professional development.",
  ],
};
