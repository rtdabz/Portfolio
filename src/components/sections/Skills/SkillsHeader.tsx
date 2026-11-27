import { SectionHeader } from "@/components/layout/section-header";
import type { SkillsHeaderData } from "@/data/skills";

interface SkillsHeaderProps {
  header: SkillsHeaderData;
  headingId: string;
}

export function SkillsHeader({ header, headingId }: SkillsHeaderProps) {
  return (
    <SectionHeader
      eyebrow={header.eyebrow}
      heading={header.heading}
      description={header.description}
      headingId={headingId}
    />
  );
}
