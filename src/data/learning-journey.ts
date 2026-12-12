import type { LearningThemeItem } from "@/types/portfolio";

export interface LearningJourneyData {
  heading: string;
  description: string;
  themes: readonly LearningThemeItem[];
}

export const LEARNING_JOURNEY: LearningJourneyData = {
  heading: "Hands-on Learning",
  description:
    "The areas I continue to practice alongside my software projects.",
  themes: [
    {
      id: "software",
      title: "Software Development",
      description:
        "Improving application architecture, frontend development, backend systems, and database management.",
    },
    {
      id: "systems",
      title: "Systems & Infrastructure",
      description:
        "Practicing operating system installation, server and application setup, network configuration, and basic troubleshooting.",
    },
    {
      id: "design",
      title: "Design & User Experience",
      description:
        "Improving interface design, usability, visual hierarchy, and prototyping skills.",
    },
  ],
};
