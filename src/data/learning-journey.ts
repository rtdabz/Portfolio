import type { LearningThemeItem } from "@/types/portfolio";

export interface LearningJourneyData {
  heading: string;
  description: string;
  themes: readonly LearningThemeItem[];
}

export const LEARNING_JOURNEY: LearningJourneyData = {
  heading: "Always Learning",
  description:
    "I'm continuously exploring new technologies, improving my development workflow, and expanding my understanding of different areas of information technology.",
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
        "Developing practical knowledge of operating systems, server environments, network configuration, and troubleshooting.",
    },
    {
      id: "design",
      title: "Design & User Experience",
      description:
        "Improving interface design, usability, visual hierarchy, and prototyping skills.",
    },
  ],
};
