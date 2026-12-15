import { Skeleton, SkeletonLine as Line } from "@/components/ui/Skeleton";
import type { ProjectItem } from "@/types/portfolio";
import { getProjectImages } from "@/data/projects";

export function ProjectCardSkeleton({ project }: { project: ProjectItem }) {
  const actions = [
    project.caseStudyHref && "Read Case Study",
    project.liveUrl && "View Project",
    project.repoUrl
      ? "GitHub"
      : project.repoVisibility === "private" && "Private Repository",
  ].filter(Boolean);
  return (
    <article
      className={`flex h-full flex-col rounded-2xl border border-border p-4 sm:p-5 ${project.featured ? "bg-surface" : "bg-bg-secondary"}`}
    >
      <div className="skeleton relative aspect-video w-full rounded-xl">
        <Skeleton className="absolute right-2.5 top-2.5 h-6 w-16 rounded-full border border-border" />
        {getProjectImages(project).length > 1 && (
          <Skeleton className="absolute right-2.5 bottom-2.5 h-6 w-20 rounded-full border border-border" />
        )}
      </div>
      <div className="flex flex-1 flex-col px-1 pt-4 pb-1 sm:px-1.5">
        <div className="mb-3 flex flex-wrap justify-between gap-2 text-xs font-medium">
          <Line>{project.tag ?? project.category}</Line>
          <div className="flex items-center gap-1.5">
            <Skeleton className="size-1.5 rounded-full" />
            <Line>{project.status}</Line>
          </div>
        </div>
        <div className="mb-3">
          <h3 className="text-xl leading-snug font-semibold tracking-tight">
            {project.redirectUrl || project.liveUrl ? (
              <span className="inline-flex gap-1.5">
                <span>
                  <Line>{project.title}</Line>
                </span>
                <i className="skeleton mt-1 size-4 shrink-0" />
              </span>
            ) : (
              <Line>{project.title}</Line>
            )}
          </h3>
          {project.fullName && (
            <p className="mt-1 text-xs leading-relaxed">
              <Line>{project.fullName}</Line>
            </p>
          )}
        </div>
        {project.responsibilities ? (
          <div className="mb-4 text-sm leading-relaxed text-text-secondary">
            <p className="mb-2 font-semibold text-text-primary"><Line>{project.contribution}</Line></p>
            <ul className="list-disc space-y-1 pl-5 marker:text-accent-secondary">
              {project.responsibilities.map((task) => (
                <li key={task}><Line>{task}</Line></li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="mb-4 text-sm leading-relaxed">
            <Line>{project.description}</Line>
          </p>
        )}
        <div className="mt-auto border-t border-border/80 pt-4">
          <ul className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="skeleton rounded-md border border-transparent px-2 py-0.5 text-xs font-medium"
              >
                {tech}
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3 pt-4">
            {project.contribution && !project.responsibilities && (
              <p className="text-xs leading-relaxed font-medium sm:text-[0.8125rem]">
                <Line>Contribution: {project.contribution}</Line>
              </p>
            )}
            {!!actions.length && (
              <div className="flex flex-wrap gap-2.5">
                {actions.map((label) => (
                  <div
                    key={String(label)}
                    className="skeleton h-9 rounded-md px-6 text-xs font-medium"
                  >
                    {label}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
