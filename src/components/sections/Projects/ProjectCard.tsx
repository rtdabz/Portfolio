"use client";

import { useState } from "react";
import Link from "next/link";
import { InteractiveCard } from "@/components/ui/interactive-card";
import { ArrowRight, ArrowUpRight, Code2, Lock } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { ProjectVisual } from "@/components/sections/Projects/ProjectVisual";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import {
  VIEWPORT_CONFIG,
  createFadeSlideUpVariants,
  reducedMotionVariants,
} from "@/lib/animations";
import { cn } from "@/lib/cn";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  disableEntranceAnimation?: boolean;
}

function hasValidUrl(url: string | null | undefined): url is string {
  return typeof url === "string" && url.trim().length > 0;
}

export function ProjectCard({
  project,
  index,
  disableEntranceAnimation = false,
}: ProjectCardProps) {
  const prefersReducedMotion = useReducedMotionPreference();
  const [isHovered, setIsHovered] = useState(false);

  const cardVariants = prefersReducedMotion
    ? reducedMotionVariants
    : createFadeSlideUpVariants({
        distance: 16,
        duration: 0.48,
        delay: (index % 4) * 0.06,
      });

  const liveUrl = hasValidUrl(project.liveUrl) ? project.liveUrl.trim() : null;
  const repoUrl = hasValidUrl(project.repoUrl) ? project.repoUrl.trim() : null;
  const redirectUrl = hasValidUrl(project.redirectUrl)
    ? project.redirectUrl.trim()
    : liveUrl;
  const caseStudyHref = hasValidUrl(project.caseStudyHref)
    ? project.caseStudyHref.trim()
    : null;
  const isPrivateRepo = project.repoVisibility === "private" && !repoUrl;
  const hasActions = Boolean(caseStudyHref || liveUrl || repoUrl || isPrivateRepo);

  return (
    <InteractiveCard
      initial={disableEntranceAnimation || prefersReducedMotion ? false : "hidden"}
      animate={prefersReducedMotion && !disableEntranceAnimation ? "visible" : undefined}
      whileInView={disableEntranceAnimation || prefersReducedMotion ? undefined : "visible"}
      viewport={VIEWPORT_CONFIG}
      variants={disableEntranceAnimation ? undefined : cardVariants}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      className={cn(
        "group flex h-full flex-col p-4 sm:p-5",
        project.featured ? "bg-surface" : "bg-bg-secondary",
        redirectUrl &&
          "cursor-pointer hover:border-accent/80 hover:[box-shadow:var(--shadow-card-hover)] has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-accent-secondary has-[a:focus-visible]:ring-offset-2 has-[a:focus-visible]:ring-offset-bg",
      )}
    >
      <ProjectVisual project={project} index={index} isHovered={isHovered} imageSizes="(min-width: 1440px) 390px, (min-width: 1100px) 31vw, (min-width: 720px) 46vw, 92vw" />

      <div className="flex flex-1 flex-col px-1 pt-4 pb-1 sm:px-1.5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-medium text-text-muted">
            {project.tag ?? project.category}
          </span>

          <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-text-secondary">
            <span
              className={cn("size-1.5 rounded-full", project.status === "Archived" ? "bg-text-muted" : "bg-accent")}
              aria-hidden="true"
            />
            <span>{project.status}</span>
          </span>
        </div>

        <div className="mb-3">
          <h3 className="text-xl leading-snug font-semibold tracking-tight text-text-primary">
            {redirectUrl ? (
              <a
                href={redirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${project.title} at ${redirectUrl}`}
                className="inline-flex items-start gap-1.5 rounded-sm focus:outline-none after:absolute after:inset-0 after:z-10 after:rounded-2xl"
              >
                <span>{project.title}</span>
                <ArrowUpRight
                  className="mt-1 h-4 w-4 shrink-0 text-text-muted transition-[color,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-secondary motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                  aria-hidden="true"
                />
              </a>
            ) : (
              project.title
            )}
          </h3>

          {project.fullName && (
            <p className="mt-1 text-xs leading-relaxed text-text-muted">{project.fullName}</p>
          )}
        </div>

        {project.responsibilities ? (
          <div className="mb-4 text-sm leading-relaxed text-text-secondary">
            <p className="mb-2 font-semibold text-text-primary">{project.contribution}</p>
            <ul className="list-disc space-y-1 pl-5 marker:text-accent-secondary">
              {project.responsibilities.map((task) => (
                <li key={task}>{task}</li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="mb-4 text-sm leading-relaxed text-text-secondary">
            {project.description}
          </p>
        )}

        {/* Tech Stack, Contribution & Bottom-Anchored Actions */}
        <div className="mt-auto border-t border-border/80 pt-4">
          <ul
            aria-label={`${project.title} technologies`}
            className="flex flex-wrap gap-1.5"
          >
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-border bg-bg px-2 py-0.5 text-xs font-medium text-text-secondary transition-[color,border-color] duration-150 group-hover:border-border/90 group-hover:text-text-primary/90"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3 pt-4">
            {project.contribution && !project.responsibilities && (
              <p className="text-xs leading-relaxed sm:text-[0.8125rem]">
                <span className="font-medium text-text-muted">Contribution: </span>
                <span className="font-medium text-text-primary/95">
                  {project.contribution}
                </span>
              </p>
            )}

            {hasActions && (
              <div className="relative z-20 flex min-h-[2.25rem] flex-wrap items-center gap-2.5">
                {caseStudyHref && (
                  <Link
                    href={caseStudyHref}
                    className={buttonVariants({
                      variant: "primary",
                      size: "sm",
                      className: "group/case",
                    })}
                  >
                    <span>Read Case Study</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover/case:translate-x-0.5 motion-reduce:group-hover/case:translate-x-0"
                      aria-hidden="true"
                    />
                  </Link>
                )}

                {liveUrl && (
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants({
                      variant: "outline",
                      size: "sm",
                      className:
                        "border-accent/45 bg-accent/10 text-text-primary hover:border-accent-secondary/80 hover:bg-accent/20",
                    })}
                  >
                    <span>View Project</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                )}

                {repoUrl && (
                  <a
                    href={repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                    className={buttonVariants({
                      variant: "outline",
                      size: "sm",
                      className:
                        "border-border bg-bg text-text-primary hover:border-accent/60 hover:bg-surface-elevated",
                    })}
                  >
                    <Code2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-75" aria-hidden="true" />
                  </a>
                )}

                {isPrivateRepo && (
                  <span className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border/80 bg-bg px-3 text-xs font-medium text-text-muted">
                    <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Private Repository</span>
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </InteractiveCard>
  );
}
