"use client";

import { useCallback, useState, type MouseEvent } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Code2, Lock } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { ProjectRedirectOverlay } from "@/components/sections/Projects/ProjectRedirectOverlay";
import { ProjectVisual } from "@/components/sections/Projects/ProjectVisual";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import {
  MOTION_EASING,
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
  const [isRedirecting, setIsRedirecting] = useState(false);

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
    : null;
  const isPrivateRepo = project.repoVisibility === "private" && !repoUrl;
  const hasActions = Boolean(liveUrl || repoUrl || isPrivateRepo);

  const handleRedirectClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      !redirectUrl ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    setIsRedirecting(true);
  };

  const handleCancelRedirect = useCallback(() => {
    setIsRedirecting(false);
  }, []);

  return (
    <>
      <motion.article
        initial={disableEntranceAnimation ? false : "hidden"}
        whileInView={disableEntranceAnimation ? undefined : "visible"}
        viewport={disableEntranceAnimation ? undefined : { once: true, amount: 0.15 }}
        variants={disableEntranceAnimation ? undefined : cardVariants}
        whileHover={
          prefersReducedMotion
            ? undefined
            : {
                y: -3,
                transition: { duration: 0.22, ease: MOTION_EASING },
              }
        }
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
        className={cn(
          "group relative flex h-full flex-col rounded-2xl border p-4 transition-[color,background-color,border-color,box-shadow] duration-200 sm:p-5",
          project.featured
            ? "border-border-accent/55 bg-surface [box-shadow:var(--shadow-card-accent-inset)] hover:border-accent/70 hover:bg-surface-elevated/85"
            : "border-border bg-bg-secondary [box-shadow:var(--shadow-card-inset)] hover:border-border-accent hover:bg-surface/85",
          redirectUrl &&
            "cursor-pointer hover:border-accent/80 hover:[box-shadow:var(--shadow-card-hover)] has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-accent-secondary has-[a:focus-visible]:ring-offset-2 has-[a:focus-visible]:ring-offset-bg",
        )}
      >
        <ProjectVisual project={project} index={index} isHovered={isHovered} />

        <div className="flex flex-1 flex-col px-1 pt-4 pb-1 sm:px-1.5">
          {/* Metadata Row: Uniform height keeps all titles aligned across cards */}
          <div className="mb-3 flex h-[3.25rem] flex-col justify-start gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="min-w-0 truncate text-[0.6875rem] font-medium uppercase tracking-[0.07em] text-text-muted">
                {project.category}
              </span>

              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-surface-elevated px-2.5 py-0.5 text-[0.6875rem] font-medium text-accent-secondary">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-accent"
                  aria-hidden="true"
                />
                <span>{project.status}</span>
              </span>
            </div>

            <div className="flex h-6 items-center">
              {project.tag && (
                <span className="inline-flex items-center rounded-full border border-border-accent/55 bg-accent/10 px-2.5 py-0.5 text-[0.6875rem] font-medium text-accent-secondary">
                  {project.tag}
                </span>
              )}
            </div>
          </div>

          {/* Title & Reserved Subtitle Slot */}
          <div className="mb-3">
            <h3 className="min-h-[3.125rem] text-lg leading-snug font-semibold tracking-[-0.02em] text-text-primary sm:min-h-[3.5rem] sm:text-xl lg:min-h-[3.125rem] lg:text-lg xl:min-h-[3.5rem] xl:text-xl">
              {redirectUrl ? (
                <a
                  href={redirectUrl}
                  onClick={handleRedirectClick}
                  aria-label={`Visit ${project.title} at ${redirectUrl}`}
                  className="inline-flex items-start gap-1.5 rounded-sm focus:outline-none after:absolute after:inset-0 after:z-10 after:rounded-2xl"
                >
                  <span className="line-clamp-2">{project.title}</span>
                  <ArrowUpRight
                    className="mt-1 h-4 w-4 shrink-0 text-text-muted transition-[color,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-secondary motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <span className="line-clamp-2">{project.title}</span>
              )}
            </h3>

            <p
              aria-hidden={!project.fullName || undefined}
              title={project.fullName ?? undefined}
              className="mt-1 h-[2.5rem] line-clamp-2 text-xs font-medium leading-[1.25rem] text-text-muted sm:text-[0.8125rem]"
            >
              {project.fullName ?? ""}
            </p>
          </div>

          {/* Description: Fixed height ensures technology tags align identically */}
          <p
            title={project.description}
            className="mb-4 h-[7.5rem] line-clamp-5 text-sm leading-6 text-text-secondary"
          >
            {project.description}
          </p>

          {/* Tech Stack, Contribution & Bottom-Anchored Actions */}
          <div className="flex flex-1 flex-col border-t border-border/80 pt-4">
            <ul
              aria-label={`${project.title} technologies`}
              className="flex min-h-[5.25rem] flex-wrap content-start gap-1.5"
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

            <div className="mt-auto flex flex-col gap-3 pt-4">
              {project.contribution && (
                <p className="line-clamp-2 text-xs leading-relaxed sm:text-[0.8125rem]">
                  <span className="font-medium text-text-muted">Contribution: </span>
                  <span className="font-medium text-text-primary/95">
                    {project.contribution}
                  </span>
                </p>
              )}

              {hasActions && (
                <div className="relative z-20 flex min-h-[2.25rem] flex-wrap items-center gap-2.5">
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
      </motion.article>

      {redirectUrl && (
        <ProjectRedirectOverlay
          isOpen={isRedirecting}
          title={project.title}
          targetUrl={redirectUrl}
          onCancel={handleCancelRedirect}
        />
      )}
    </>
  );
}
