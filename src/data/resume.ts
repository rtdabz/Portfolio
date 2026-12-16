export interface ResumeExperienceEntry {
  title: string;
  badge: string;
  meta: string;
  bullets: readonly string[];
}

export interface ResumeData {
  pdfHref: string;
  downloadName: string;
  atsDownloads: readonly { href: string; label: string }[];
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
    website: string;
    location: string;
  };
  skills: readonly string[];
  languages: readonly string[];
  profile: string;
  projects: readonly ResumeExperienceEntry[];
  experience: readonly ResumeExperienceEntry[];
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
  atsDownloads: [
    { href: "/resume/RICHIE_TAMPOY_DADUBO_ATS.pdf", label: "v1 (w/Photo)" },
    { href: "/resume/Richie-Dadubo-Resume-ATS.pdf", label: "v2 (w/o Photo)" },
  ],
  photo: {
    src: "/images/richie-portrait.webp",
    alt: "Richie Tampoy Dadubo portrait",
  },
  firstName: "RICHIE",
  restName: "TAMPOY DADUBO",
  headline: "BSIT Student | Software Development & IT",
  contact: {
    phone: "+63-985-189-3711",
    email: "daduborichie.13@gmail.com",
    website: "rchddb.vercel.app",
    location: "Cebole, Quezon, Bukidnon",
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
    "I am an Information Technology student at Tagoloan Community College who enjoys working with technology, developing applications, and solving technical problems. I am interested in learning different areas of IT and improving my skills through hands-on experience and personal projects. I am always open to learning new things, facing challenges, and gaining experience that will help me grow professionally.",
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
  experience: [
    {
      title: "ENEbill – Software Testing & Development Assistance",
      badge: "Project-Based Experience",
      meta: "6 Days",
      bullets: [
        "Assisted with application testing, troubleshooting, and bug identification.",
        "Fixed minor issues and helped resolve complex bugs under developer guidance.",
      ],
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
