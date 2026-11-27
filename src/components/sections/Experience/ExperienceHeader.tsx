import { SectionHeader } from "@/components/layout/section-header";
import type { ExperienceHeaderData } from "@/data/experience";

interface ExperienceHeaderProps {
  header: ExperienceHeaderData;
  headingId: string;
}

export function ExperienceHeader({ header, headingId }: ExperienceHeaderProps) {
  return (
    <SectionHeader
      eyebrow={header.eyebrow}
      heading={header.heading}
      description={header.description}
      headingId={headingId}
    />
  );
}
