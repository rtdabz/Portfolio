"use client";

import { useCallback, useState, type MouseEvent } from "react";
import {
  ArrowUpRight,
  Code2,
  FolderKanban,
  Globe,
  Lock,
  Monitor,
  Sparkles,
  Terminal,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import {
  SaasCarousel,
  type SaasCarouselRenderHelpers,
  type SaasCarouselSlideMeta,
} from "@/components/ui/saas-carousel";
import { TechnologiesTicker } from "@/components/ui/technologies-ticker";
import { ProjectRedirectOverlay } from "@/components/sections/Projects/ProjectRedirectOverlay";
import { ProjectVisual } from "@/components/sections/Projects/ProjectVisual";
import type { ProjectItem, ProjectVisualTheme } from "@/types/portfolio";

interface ProjectsCarouselProps {
  projects: readonly ProjectItem[];
}

function hasValidUrl(url: string | null | undefined): url is string {
  return typeof url === "string" && url.trim().length > 0;
}

function ProjectThemeIcon({ theme }: { theme: ProjectVisualTheme }) {
  const iconClass = "h-3.5 w-3.5 shrink-0";

  switch (theme) {
    case "scheduling":
    case "records-system":
    case "facility-access":
      return <Globe className={iconClass} aria-hidden="true" />;
    case "desktop-ledger":
    case "retail-pos":
      return <Monitor className={iconClass} aria-hidden="true" />;
    case "voice-ai":
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case "banking-console":
      return <Terminal className={iconClass} aria-hidden="true" />;
    case "task-kanban":
      return <FolderKanban className={iconClass} aria-hidden="true" />;
  }
}

interface ProjectCarouselDetailsProps {
  project: ProjectItem;
  onPauseChange: (isPaused: boolean) => void;
}

function ProjectCarouselDetails({
  project,
  onPauseChange,
}: ProjectCarouselDetailsProps) {
  const [isRedirecting, setIsRedirecting] = useState(false);

  const liveUrl = hasValidUrl(project.liveUrl) ? project.liveUrl.trim() : null;
  const repoUrl = hasValidUrl(project.repoUrl) ? project.repoUrl.trim() : null;
  const redirectUrl = hasValidUrl(project.redirectUrl)
    ? project.redirectUrl.trim()
    : null;
  const isPrivateRepo = project.repoVisibility === "private" && !repoUrl;
  const hasActions = Boolean(redirectUrl || liveUrl || repoUrl || isPrivateRepo);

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
    onPauseChange(true);
  };

  const handleCancelRedirect = useCallback(() => {
    setIsRedirecting(false);
    onPauseChange(false);
  }, [onPauseChange]);

  return (
    <>
      <div className="space-y-4">
        {/* Category, Tag & Status Row */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-accent-secondary">
              <ProjectThemeIcon theme={project.visualTheme} />
              <span>{project.category}</span>
            </span>

            {project.tag && (
              <>
                <span aria-hidden="true" className="text-border">
                  •
                </span>
                <span className="inline-flex items-center rounded-full border border-border-accent/55 bg-accent/10 px-2.5 py-0.5 text-[0.6875rem] font-medium text-accent-secondary">
                  {project.tag}
                </span>
              </>
            )}
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg px-2.5 py-0.5 text-xs font-medium text-text-secondary">
            <span
              className="h-1.5 w-1.5 rounded-full bg-accent"
              aria-hidden="true"
            />
            <span>{project.status}</span>
          </span>
        </div>

        {/* Title, Full Name & Contribution */}
        <div className="space-y-1.5">
          <h3 className="text-xl font-semibold tracking-[-0.02em] text-text-primary sm:text-2xl">
            {redirectUrl ? (
              <a
                href={redirectUrl}
                onClick={handleRedirectClick}
                aria-label={`Visit ${project.title} at ${redirectUrl}`}
                className="group/title inline-flex items-center gap-1.5 rounded-sm transition-colors duration-150 hover:text-accent-secondary focus-ring"
              >
                <span>{project.title}</span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-text-muted transition-[color,transform] duration-200 group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 group-hover/title:text-accent-secondary motion-reduce:group-hover/title:translate-x-0 motion-reduce:group-hover/title:translate-y-0"
                  aria-hidden="true"
                />
              </a>
            ) : (
              project.title
            )}
          </h3>

          {project.fullName && (
            <p className="text-xs font-medium leading-relaxed text-text-muted sm:text-[0.8125rem]">
              {project.fullName}
            </p>
          )}

          {project.contribution && (
            <p className="pt-0.5 text-sm font-medium leading-snug text-accent-secondary">
              {project.contribution}
            </p>
          )}
        </div>

        {/* Description */}
        <p className="max-w-[62ch] text-sm leading-[1.68] text-text-secondary sm:text-[0.9375rem]">
          {project.description}
        </p>
      </div>

      {/* Footer: Technologies Used & Project Actions */}
      <div className="space-y-4 border-t border-border/80 pt-4">
        {project.technologies.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-text-muted">
              Technologies Used
            </p>

            <TechnologiesTicker
              itemId={project.slug}
              title={project.title}
              technologies={project.technologies}
            />
          </div>
        )}

        {hasActions && (
          <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
            {redirectUrl && (
              <a
                href={redirectUrl}
                onClick={handleRedirectClick}
                aria-label={`View ${project.title} at ${redirectUrl}`}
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
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 opacity-75"
                  aria-hidden="true"
                />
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

interface ProjectCarouselMediaProps {
  project: ProjectItem;
  activeIndex: number;
  onPauseChange: (isPaused: boolean) => void;
}

function ProjectCarouselMedia({
  project,
  activeIndex,
  onPauseChange,
}: ProjectCarouselMediaProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <ProjectVisual
        project={project}
        index={activeIndex}
        isHovered={isHovered}
        imageSizes="(min-width: 1280px) 620px, (min-width: 768px) 46vw, 92vw"
        onGalleryOpenChange={onPauseChange}
      />
    </div>
  );
}

/**
 * Automatic SaaS-style featured project carousel for the Selected Work section,
 * sharing the SaasCarousel design system and interaction standards with Journey.
 */
export function ProjectsCarousel({ projects }: ProjectsCarouselProps) {
  const getItemMeta = useCallback(
    (project: ProjectItem): SaasCarouselSlideMeta => ({
      id: project.slug,
      label: project.title,
      contextLabel: project.tag ?? project.category,
      slideAriaLabelPrefix: "Project",
    }),
    [],
  );

  const renderMedia = useCallback(
    (
      project: ProjectItem,
      { activeIndex, onPauseChange }: SaasCarouselRenderHelpers,
    ) => (
      <ProjectCarouselMedia
        project={project}
        activeIndex={activeIndex}
        onPauseChange={onPauseChange}
      />
    ),
    [],
  );

  const renderDetails = useCallback(
    (project: ProjectItem, { onPauseChange }: SaasCarouselRenderHelpers) => (
      <ProjectCarouselDetails project={project} onPauseChange={onPauseChange} />
    ),
    [],
  );

  return (
    <SaasCarousel
      items={projects}
      getItemMeta={getItemMeta}
      ariaLabel="Selected work featured projects"
      paginationAriaLabel="Choose a project"
      renderMedia={renderMedia}
      renderDetails={renderDetails}
    />
  );
}
