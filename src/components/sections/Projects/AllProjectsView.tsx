import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ProjectsArchiveGrid } from "@/components/sections/Projects/ProjectsArchiveGrid";
import { MotionReveal } from "@/components/ui/motion";
import {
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
        <div className="space-y-7 sm:space-y-9">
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

            <MotionReveal inView={false} distance={8}>
              <h1 id={ALL_PROJECTS_HEADING_ID} className="text-4xl font-semibold tracking-tight sm:text-5xl">
                {PROJECTS_ARCHIVE_HEADER.heading}
              </h1>
              <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-text-secondary sm:text-base">
                {PROJECTS_ARCHIVE_HEADER.description}
              </p>
            </MotionReveal>
          </div>

          <ProjectsArchiveGrid />
        </div>
      </Container>
    </Section>
  );
}
