import { GITHUB_SECTION_CONTENT } from "@/data/github";
import {
  PageSkeleton,
  Skeleton,
  SkeletonLine as Line,
} from "@/components/ui/Skeleton";
import { ProjectCardSkeleton } from "@/components/sections/Projects/ProjectCardSkeleton";
import { GitHubSkeleton } from "@/components/sections/GitHub/GitHubSkeleton";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { PROJECT_FILTERS, filterProjects } from "@/data/projects";

export default function ProjectsSkeleton() {
  const projects = filterProjects("all");
  return (
    <PageSkeleton
      label="projects"
      className="flex flex-1 flex-col outline-none"
    >
      <div className="panel-page !pb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex w-full max-w-full gap-1 rounded-xl border border-border bg-bg-secondary p-1 sm:w-auto">
            {PROJECT_FILTERS.map(({ id, label }) => (
              <div
                key={id}
                className="skeleton inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-lg px-2 text-xs font-medium whitespace-nowrap sm:flex-none sm:px-4 sm:text-sm"
              >
                <span className="sm:hidden">{label.split(" ")[0]}</span>
                <span className="hidden sm:inline">{label}</span>
                <span className="text-xs tabular-nums">
                  {filterProjects(id).length}
                </span>
              </div>
            ))}
          </div>
          <div className="flex w-full items-center gap-2 sm:w-auto">
            <span className="mr-auto text-sm sm:mr-3">
              <Line>1 of {projects.length}</Line>
            </span>
            <Skeleton className="size-10 rounded-full" />
            <Skeleton className="size-10 rounded-full" />
          </div>
        </div>
        {/* The tallest slide sets the track height even when it is offscreen. */}
        <div className="-mx-2.5 flex overflow-clip py-6">
          {projects.map((project) => (
            <div
              key={project.slug}
              className="w-full min-w-0 shrink-0 px-2.5 min-[720px]:w-1/2 min-[1300px]:w-1/3"
            >
              <ProjectCardSkeleton project={project} />
            </div>
          ))}
        </div>
        <div className="flex h-10 items-center justify-center">
          {projects.map(({ slug }, index) => (
            <div key={slug} className="flex w-8 justify-center">
              <Skeleton
                className={
                  index ? "size-1.5 rounded-full" : "h-1.5 w-5 rounded-full"
                }
              />
            </div>
          ))}
        </div>
      </div>
      <Section surface="secondary" bordered="top" spacing="compact">
        <Container>
          <div className="space-y-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl space-y-4">
                <Skeleton className="h-6 w-32" />
                <h2 className="text-[1.75rem] font-semibold leading-[1.16] tracking-[-0.025em] sm:text-3xl lg:text-[2.25rem] xl:text-[2.5rem]">
                  <Line>{GITHUB_SECTION_CONTENT.heading}</Line>
                </h2>
              </div>
              <Skeleton className="h-[38px] w-60 shrink-0 rounded-lg" />
            </div>
            <GitHubSkeleton />
          </div>
        </Container>
      </Section>
    </PageSkeleton>
  );
}
