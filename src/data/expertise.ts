export type ExpertiseCategoryIconKey =
  | "development"
  | "system-admin"
  | "networking";

export interface ExpertiseCategory {
  id: ExpertiseCategoryIconKey;
  title: string;
  description: string;
}

export interface TechnicalExpertiseData {
  heading: string;
  description: string;
  categories: readonly ExpertiseCategory[];
}

export const TECHNICAL_EXPERTISE: TechnicalExpertiseData = {
  heading: "Technical Foundation",
  description:
    "What I practice across applications, systems, and networks.",
  categories: [
    {
      id: "development",
      title: "Software & Interface Design",
      description:
        "Designing and building interfaces and backend workflows for tasks such as scheduling classes and tracking inventory.",
    },
    {
      id: "system-admin",
      title: "System Administration",
      description:
        "Installing Windows and Linux and practicing server setup, application configuration, and basic system maintenance.",
    },
    {
      id: "networking",
      title: "Networking & Infrastructure",
      description:
        "Simulating network layouts and practicing cabling, connectivity configuration, and basic troubleshooting.",
    },
  ],
};
