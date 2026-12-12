import { SectionHeader } from "@/components/layout/section-header";
import type { ProjectsSectionHeaderData } from "@/data/projects";

interface ProjectsHeaderProps {
  header: ProjectsSectionHeaderData;
  headingId: string;
  as?: "h1" | "h2";
}

export function ProjectsHeader({ header, headingId, as = "h2" }: ProjectsHeaderProps) {
  return (
    <SectionHeader
      eyebrow={header.eyebrow}
      heading={header.heading}
      description={header.description}
      headingId={headingId}
      as={as}
    />
  );
}
