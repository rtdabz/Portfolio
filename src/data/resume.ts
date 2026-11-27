export interface ResumeProjectEntry {
  title: string;
  badge: string;
  meta: string;
  bullets: readonly string[];
}

export interface ResumeData {
  pdfHref: string;
  downloadName: string;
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
  academicProjects: readonly ResumeProjectEntry[];
  involvement: readonly string[];
}

export const RESUME_DATA: ResumeData = {
  pdfHref: "/resume/Richie-Dadubo-Resume.pdf",
  downloadName: "Richie-Dadubo-Resume.pdf",
  photo: {
    src: "/images/richie-resume-photo.png",
    alt: "Richie Tampoy Dadubo portrait",
  },
  firstName: "RICHIE",
  restName: "TAMPOY DADUBO",
  headline: "INFORMATION TECHNOLOGY STUDENT - WEB DEVELOPER",
  contact: {
    phone: "+63-985-189-3711",
    email: "daduborichie.13@gmail.com",
    location: "Cebole, Quezon, Bukidnon",
  },
  education: {
    period: "2023 - Present",
    institution: "TAGOLOAN COMMUNITY COLLEGE",
    degree: "Bachelor of Science Information Technology",
  },
  skills: [
    "Laravel",
    "React TypeScript",
    "Git",
    "PHP/HTML/CSS/JAVASCRIPT",
  ],
  languages: ["English", "Tagalog", "Bisaya"],
  profile:
    "A dedicated 3rd-year Information Technology student with a passion for building functional and user-friendly web applications. Proficient in React and TypeScript for frontend development and Laravel for backend systems, with a strong foundation in PHP, MySQL, and Git-based workflows. Eager to apply academic knowledge to real-world projects and grow through hands-on experience.",
  academicProjects: [
    {
      title: "Internet Cafe Point-of-Sale System",
      badge: "ACADEMIC",
      meta: "Developer • React & TypeScript & Laravel",
      bullets: [
        "Designed and developed a Point-of-Sale system tailored for Internet Cafe operations, handling session billing, transaction recording, and basic sales tracking.",
        "Built the frontend interface for cashier workflows and session management, with a focus on usability and efficiency.",
        "Implemented backend logic for computing usage time, generating receipts, and maintaining transaction history.",
      ],
    },
    {
      title: "ClassTrack",
      badge: "IN PROGRESS",
      meta: "Personal Project • Next.js & TypeScript & Laravel",
      bullets: [
        "Developing a student assignment tracking web app with a dashboard showing total, pending, overdue, and completed assignments.",
        "Integrated Google account authentication and Google Classroom sync to automatically pull assignments and course data.",
        "Features include recent assignments view, upcoming due dates, calendar, and per-course module tracking.",
      ],
    },
    {
      title: "Class Conflict Scheduling System",
      badge: "IN PROGRESS",
      meta: "Personal Practice Project • Laravel & React (Inertia.js)",
      bullets: [
        "Building a scheduling web app as a personal learning project using Laravel for the backend and React for the frontend interface.",
        "Exploring conflict detection logic for scheduling, covering basic constraint handling between time slots and resources.",
      ],
    },
  ],
  involvement: [
    "Attended academic webinars as part of coursework and professional development.",
  ],
};
