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

const education: AboutEducationData = {
  institution: "Tagoloan Community College",
  degree: "Bachelor of Science in Information Technology (BSIT)",
};

export const ABOUT_SUMMARY = [
  `I’m Richie Dadubo, a BSIT student at ${education.institution}.`,
  "I enjoy building web and desktop apps, designing interfaces and trying new tools to solve everyday problems.",
];

export const ABOUT_CONTENT: AboutContentData = {
  eyebrow: "ABOUT ME",
  heading: {
    lead: "I’m Richie,",
    highlight: "a BSIT student who loves building software.",
  },
  paragraphs: [
    `I’m Richie Dadubo, a BSIT student at ${education.institution}. I build web and desktop apps that make everyday tasks easier.`,
    "I enjoy the design side of development as much as writing code. When I work on a screen, I ask myself what someone is trying to do and how I can make the next step clearer.",
    "I’m also curious about what keeps an app running. I explore networking and system administration, and I experiment with AI tools to test ideas and debug code.",
    "I learn best by building something, making mistakes, figuring out what went wrong, and finding ways to correct them. Every challenge becomes an opportunity to learn, improve, and develop better skills. That's how I'm working toward becoming a well-rounded developer.",
  ],
  story: null,
  education,
};
