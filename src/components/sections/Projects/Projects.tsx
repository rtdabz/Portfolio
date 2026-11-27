import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ProjectCard } from "@/components/sections/Projects/ProjectCard";
import { ProjectsHeader } from "@/components/sections/Projects/ProjectsHeader";
import { ViewAllProjectsLink } from "@/components/sections/Projects/ViewAllProjectsLink";
import { SECTION_IDS } from "@/data/navigation";
import {
  PROJECTS_HEADER,
  PROJECTS_NAVIGATION,
  getFeaturedProjects,
} from "@/data/projects";

const PROJECTS_HEADING_ID = "projects-heading";

export function Projects() {
  const featuredProjects = getFeaturedProjects();

  return (
    <Section
      id={SECTION_IDS.projects}
      bordered="top"
      spacing="default"
      aria-labelledby={PROJECTS_HEADING_ID}
    >
      <Container>
        <div className="space-y-10 sm:space-y-12 lg:space-y-14">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <ProjectsHeader
              header={PROJECTS_HEADER}
              headingId={PROJECTS_HEADING_ID}
            />

            <ViewAllProjectsLink
              href={PROJECTS_NAVIGATION.viewAllHref}
              label={PROJECTS_NAVIGATION.viewAllLabel}
            />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {featuredProjects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={index}
              />
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
