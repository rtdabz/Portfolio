import { SectionHeader } from "@/components/layout/section-header";
import type { ProjectsSectionHeaderData } from "@/data/projects";

interface ProjectsHeaderProps {
  header: ProjectsSectionHeaderData;
  headingId: string;
}

export function ProjectsHeader({ header, headingId }: ProjectsHeaderProps) {
  return (
    <SectionHeader
      eyebrow={header.eyebrow}
      heading={header.heading}
      description={header.description}
      headingId={headingId}
    />
  );
}
