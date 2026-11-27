export interface AboutStory {
  label?: string;
  paragraphs: readonly string[];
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
};
