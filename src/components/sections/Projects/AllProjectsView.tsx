import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ProjectCard } from "@/components/sections/Projects/ProjectCard";
import { ProjectsHeader } from "@/components/sections/Projects/ProjectsHeader";
import {
  PROJECTS,
  PROJECTS_ARCHIVE_HEADER,
  PROJECTS_NAVIGATION,
} from "@/data/projects";

const ALL_PROJECTS_HEADING_ID = "all-projects-heading";

export function AllProjectsView() {
  return (
    <Section
      spacing="none"
      aria-labelledby={ALL_PROJECTS_HEADING_ID}
      className="flex-1 pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24"
    >
      <Container>
        <div className="space-y-10 sm:space-y-12 lg:space-y-14">
          <div className="space-y-6">
            <div>
              <Link
                href={PROJECTS_NAVIGATION.backHref}
                className="group inline-flex items-center gap-2 rounded-md py-1 text-sm font-medium text-text-secondary transition-colors duration-150 hover:text-text-primary focus-ring"
              >
                <ArrowLeft
                  className="h-4 w-4 shrink-0 text-accent-secondary transition-transform duration-200 group-hover:-translate-x-1 motion-reduce:group-hover:translate-x-0"
                  aria-hidden="true"
                />
                <span>{PROJECTS_NAVIGATION.backLabel}</span>
              </Link>
            </div>

            <ProjectsHeader
              header={PROJECTS_ARCHIVE_HEADER}
              headingId={ALL_PROJECTS_HEADING_ID}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4 xl:gap-6">
            {PROJECTS.map((project, index) => (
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
