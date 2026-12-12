export interface AboutStory {
  label?: string;
  paragraphs: readonly string[];
}

export interface AboutEducationData {
  institution: string;
  degree: string;
  description: string;
}

export interface AboutHeadingData {
  lead: string;
  highlight: string;
  tail: string;
}

export interface AboutContentData {
  eyebrow: string;
  heading: AboutHeadingData;
  paragraphs: readonly string[];
  /**
   * Optional personal background narrative.
   * Populate with verified paragraphs when available without changing component structure.
   */
  story: AboutStory | null;
  education: AboutEducationData;
}

export const ABOUT_CONTENT: AboutContentData = {
  eyebrow: "ABOUT ME",
  heading: {
    lead: "An",
    highlight: "IT student and developer",
    tail: "with a broad technical foundation.",
  },
  paragraphs: [
    "I study Information Technology at Tagoloan Community College. Through capstone and personal projects, I’ve designed interfaces and built frontend and backend features for web and desktop applications. A short-term client engagement gave me experience in software testing, debugging, and UI refinement.",
    "I’ve also practiced configuring networks, installing operating systems, and setting up servers and applications. That work helps me understand the systems that software runs on and how to troubleshoot when something goes wrong.",
  ],
  story: null,
  education: {
    institution: "Tagoloan Community College",
    degree: "Bachelor of Science in Information Technology (BSIT)",
    description:
      "My studies cover software development, networking, and the systems that support applications.",
  },
};
