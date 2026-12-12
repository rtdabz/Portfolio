export interface AboutStory {
  label?: string;
  paragraphs: readonly string[];
}

export interface AboutEducationData {
  institution: string;
  degree: string;
}

export interface AboutHeadingData {
  lead: string;
  highlight: string;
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
    lead: "I’m Richie,",
    highlight: "an IT student building software with AI assistance.",
  },
  paragraphs: [
    "I lead backend development for TCCSched, our college capstone project. I build the APIs and scheduling rules that help staff spot class conflicts and find alternative time slots.",
    "I’ve also designed interfaces for web and desktop apps and tested software for a client. Setting up networks and servers has taught me where to look when a problem goes beyond the code.",
  ],
  story: null,
  education: {
    institution: "Tagoloan Community College",
    degree: "Bachelor of Science in Information Technology (BSIT)",
  },
};
