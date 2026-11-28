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
  eyebrow: "A LITTLE ABOUT ME",
  heading: {
    lead: "Design-minded",
    highlight: "Developer.",
    tail: "Problem-solving enthusiast.",
  },
  paragraphs: [
    "I'm Richie Dadubo, a technology enthusiast with interests and hands-on experience across software development, system administration, and computer networking. I enjoy building digital solutions, configuring systems, and understanding how technology works together to solve practical problems.",
    "I believe technology is not just about writing code. It's about building useful applications, maintaining reliable systems, and creating network environments that help people and organizations work better.",
  ],
  story: null,
  education: {
    institution: "Tagoloan Community College",
    degree: "Bachelor of Science in Information Technology (BSIT)",
    description:
      "Currently pursuing a Bachelor of Science in Information Technology at Tagoloan Community College, developing knowledge and practical skills in software development, UI/UX design, system administration, and computer networking.",
  },
};
