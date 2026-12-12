import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ProjectVisual } from "@/components/sections/Projects/ProjectVisual";
import { MotionReveal } from "@/components/ui/motion";
import { InteractiveCard } from "@/components/ui/interactive-card";
import { buttonVariants } from "@/components/ui/button";
import { ViewAllProjectsLink } from "@/components/sections/Projects/ViewAllProjectsLink";
import { SECTION_IDS } from "@/data/navigation";
import {
  PROJECTS,
  PROJECTS_NAVIGATION,
} from "@/data/projects";

const PROJECTS_HEADING_ID = "projects-heading";

export function Projects() {
  const flagship = PROJECTS.find((project) => project.slug === "tcc-academic-scheduling");
  const supportingProjects = ["barangay-information-system", "rice-and-feeds-pos"]
    .map((slug) => PROJECTS.find((project) => project.slug === slug))
    .filter((project) => project !== undefined);

  return (
    <Section
      id={SECTION_IDS.projects}
      bordered="top"
      spacing="compact"
      aria-labelledby={PROJECTS_HEADING_ID}
    >
      <Container>
        <div className="space-y-8 sm:space-y-10">
          <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
            <h2 id={PROJECTS_HEADING_ID} className="text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">
              Selected work
            </h2>

            <ViewAllProjectsLink
              href={PROJECTS_NAVIGATION.viewAllHref}
              label={PROJECTS_NAVIGATION.viewAllLabel}
            />
          </div>

          {flagship && (
            <MotionReveal>
              <InteractiveCard className="showcase-light grid items-center gap-6 p-4 sm:p-6 lg:grid-cols-[1.85fr_1fr] lg:gap-9 lg:p-8">
                <ProjectVisual
                  project={flagship}
                  index={0}
                  isHovered={false}
                  imageSizes="(min-width: 1440px) 800px, (min-width: 1024px) 60vw, 100vw"
                />
                <div className="pb-2 sm:pb-0">
                  <p className="text-sm text-text-muted">{flagship.category} · {flagship.status}</p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">{flagship.title}</h3>
                  <p className="mt-4 max-w-[54ch] leading-relaxed text-text-secondary">
                    {flagship.selectedSummary}
                  </p>
                  {flagship.redirectUrl && (
                    <a
                      href={flagship.redirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonVariants({ className: "group mt-6" })}
                    >
                      Visit TCCSched
                      <ArrowUpRight aria-hidden="true" className="size-4 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
                    </a>
                  )}
                </div>
              </InteractiveCard>
            </MotionReveal>
          )}

          <div className="grid gap-10 md:grid-cols-2 md:gap-8">
            {supportingProjects.map((project, index) => (
              <MotionReveal key={project.slug}>
                <InteractiveCard className="h-full overflow-hidden bg-surface">
                  <div className="[&>div]:rounded-none [&>div]:border-0 [&>div>button]:rounded-none">
                    <ProjectVisual project={project} index={index + 1} isHovered={false} />
                  </div>
                  <div className="border-t border-border p-5 sm:p-7">
                    <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mt-2 max-w-[60ch] leading-relaxed text-text-secondary">
                      {project.selectedSummary}
                    </p>
                    {project.caseStudyHref && (
                      <Link href={project.caseStudyHref} className="group mt-4 inline-flex items-center gap-2 rounded-sm text-sm font-medium text-accent-secondary hover:text-text-primary focus-ring">
                        Read case study
                        <ArrowRight aria-hidden="true" className="size-4 transition-transform motion-safe:group-hover:translate-x-1" />
                      </Link>
                    )}
                  </div>
                </InteractiveCard>
              </MotionReveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
