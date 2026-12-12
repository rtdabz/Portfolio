"use client";

import { useLayoutEffect, useRef, useState, type TouchEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProjectCard } from "@/components/sections/Projects/ProjectCard";
import { PROJECT_FILTERS, filterProjects, type ProjectFilterId } from "@/data/projects";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { wrapCircularIndex } from "@/lib/carousel";
import { cn } from "@/lib/cn";

const controlClass =
  "inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-text-primary transition-[scale,background-color,border-color] duration-150 hover:border-border-accent hover:bg-surface-elevated motion-safe:active:scale-95 focus-ring";

export function ProjectsArchiveGrid() {
  const [filter, setFilter] = useState<ProjectFilterId>("all");
  const [position, setPosition] = useState(0);
  const isDesktop = useMediaQuery("(min-width: 1300px)");
  const isTablet = useMediaQuery("(min-width: 720px)");
  const reduced = useReducedMotionPreference();
  const track = useRef<HTMLDivElement>(null);
  const animation = useRef<Animation | null>(null);
  const previous = useRef({ position, filter });
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const projects = filterProjects(filter);
  const total = projects.length;
  const index = wrapCircularIndex(position, total);
  const columns = isDesktop ? 3 : isTablet ? 2 : 1;
  const canNavigate = total > columns;
  const buffer = canNavigate ? 2 : 0;

  // A second neighbor keeps the track filled when a new step interrupts a slide.
  const slideCount = canNavigate ? Math.max(total, columns + 2 * buffer) : total;
  const slides = Array.from({ length: slideCount }, (_, slot) => {
    const offset = slot - buffer;
    const projectIndex = wrapCircularIndex(index + offset, total);
    const project = projects[projectIndex];
    const duplicate = offset < 0 && slot + total < slideCount;
    const key = duplicate || offset >= total ? `copy-${offset}-${project.slug}` : project.slug;
    return { project, projectIndex, offset, key };
  });

  useLayoutEffect(() => {
    const element = track.current;
    const last = previous.current;
    previous.current = { position, filter };
    if (!element) return;

    const step = position - last.position;
    const changedFilter = filter !== last.filter;
    const currentTransform = getComputedStyle(element).transform;
    const remaining = currentTransform === "none" ? 0 : new DOMMatrix(currentTransform).m41;
    animation.current?.cancel();
    if (reduced) return;
    if (!changedFilter && step === 0) return;

    const stride = element.getBoundingClientRect().width / columns;
    const offset = step * stride + Math.max(-stride, Math.min(stride, remaining));
    animation.current = element.animate(
      changedFilter || Math.abs(step) > 1
        ? [{ opacity: 0.45, transform: "translateY(5px)" }, { opacity: 1, transform: "none" }]
        : [{ transform: `translateX(${offset}px)` }, { transform: "translateX(0)" }],
      { duration: changedFilter ? 240 : 350, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
  }, [position, filter, columns, reduced]);

  function move(step: number) {
    if (canNavigate) setPosition((current) => current + step);
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    const start = touchStart.current;
    touchStart.current = null;
    const end = event.changedTouches[0];
    if (!start || !end) return;
    const dx = end.clientX - start.x;
    const dy = end.clientY - start.y;
    if (Math.abs(dx) >= 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      move(dx < 0 ? 1 : -1);
    }
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="All projects carousel"
      onKeyDown={(event) => {
        if (!canNavigate || event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        if (!(event.target instanceof Element) || !event.target.closest("[data-navigation]")) return;
        event.preventDefault();
        move(event.key === "ArrowLeft" ? -1 : 1);
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label="Filter projects" className="flex w-full max-w-full gap-1 rounded-xl border border-border bg-bg-secondary p-1 sm:w-auto">
          {PROJECT_FILTERS.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={filter === option.id}
              aria-label={option.label}
              onClick={() => {
                if (filter === option.id) return;
                setFilter(option.id);
                setPosition(0);
              }}
              className={cn(
                "inline-flex min-h-10 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2 text-xs font-medium whitespace-nowrap transition-colors focus-ring sm:flex-none sm:px-4 sm:text-sm",
                filter === option.id
                  ? "bg-surface-elevated font-semibold text-accent underline decoration-2 underline-offset-4"
                  : "text-text-muted hover:text-text-primary",
              )}
            >
              <span className="sm:hidden">{option.label.split(" ")[0]}</span>
              <span className="hidden sm:inline">{option.label}</span>
              <span className="text-xs text-text-muted tabular-nums">{filterProjects(option.id).length}</span>
            </button>
          ))}
        </div>
        {canNavigate && (
          <div data-navigation className="flex w-full items-center gap-2 sm:w-auto">
            <span aria-live="polite" aria-atomic="true" className="mr-auto text-sm text-text-muted tabular-nums sm:mr-3">
              <span className="sr-only">{projects[index].title}, </span>
              {index + 1} of {total}
            </span>
            <button type="button" aria-label="Previous project" className={controlClass} onClick={() => move(-1)}>
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button type="button" aria-label="Next project" className={controlClass} onClick={() => move(1)}>
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {total > 0 ? (
        <div
          className="-mx-2.5 touch-pan-y overflow-clip py-6"
          onTouchStart={(event) => {
            if (!event.currentTarget.contains(event.target as Node)) return;
            const touch = event.touches[0];
            touchStart.current = event.touches.length === 1
              ? { x: touch.clientX, y: touch.clientY }
              : null;
          }}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={() => { touchStart.current = null; }}
        >
          <div
            ref={track}
            className="flex items-stretch [--card-width:100%] min-[720px]:[--card-width:50%] min-[1300px]:[--card-width:calc(100%/3)]"
            style={{ translate: `calc(-${buffer} * var(--card-width)) 0` }}
          >
            {slides.map(({ project, projectIndex, offset, key }) => {
              const hidden = offset < 0 || offset >= columns;
              return (
                <div
                  key={key}
                  inert={hidden}
                  aria-hidden={hidden || undefined}
                  className="w-[var(--card-width)] min-w-0 shrink-0 px-2.5"
                >
                  <ProjectCard project={project} index={projectIndex} disableEntranceAnimation />
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <p className="py-8 text-text-muted">No projects match this filter right now.</p>
      )}

      {canNavigate && (
        <div data-navigation className="flex items-center justify-center">
          {projects.map((project, target) => (
            <button
              key={project.slug}
              type="button"
              onClick={() => {
                const forward = wrapCircularIndex(target - index, total);
                move(forward > total / 2 ? forward - total : forward);
              }}
              aria-label={`Show projects starting at ${project.title}`}
              aria-current={target === index ? "true" : undefined}
              className="group flex h-10 w-8 cursor-pointer items-center justify-center rounded-md focus-ring"
            >
              <span className={cn(
                "h-1.5 w-5 rounded-full transition-[scale,background-color] duration-200 motion-reduce:transition-none",
                target === index ? "bg-accent" : "scale-x-[0.3] bg-text-muted/50 group-hover:bg-accent-secondary",
              )} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
