"use client";

import {
  useCallback,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type TouchEvent,
} from "react";
import { animate } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProjectCard } from "@/components/sections/Projects/ProjectCard";
import {
  PROJECT_FILTERS,
  filterProjects,
  type ProjectFilterId,
} from "@/data/projects";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { MOTION_EASING } from "@/lib/animations";
import { wrapCircularIndex } from "@/lib/carousel";
import { cn } from "@/lib/cn";

const DESKTOP_VISIBLE_CARDS = 4;
const TABLET_VISIBLE_CARDS = 2;
const MOBILE_VISIBLE_CARDS = 1;
const SWIPE_THRESHOLD_PX = 42;
const SLIDE_DURATION_S = 0.34;

function subscribeViewportWidth(callback: () => void) {
  if (typeof window === "undefined") {
    return () => {};
  }
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}

function getResponsiveVisibleCount(): number {
  if (typeof window === "undefined") {
    return DESKTOP_VISIBLE_CARDS;
  }
  if (window.innerWidth >= 1024) {
    return DESKTOP_VISIBLE_CARDS;
  }
  if (window.innerWidth >= 768) {
    return TABLET_VISIBLE_CARDS;
  }
  return MOBILE_VISIBLE_CARDS;
}

function getServerVisibleCount(): number {
  return DESKTOP_VISIBLE_CARDS;
}

export function ProjectsArchiveGrid() {
  const prefersReducedMotion = useReducedMotionPreference();
  const responsiveVisibleCount = useSyncExternalStore(
    subscribeViewportWidth,
    getResponsiveVisibleCount,
    getServerVisibleCount,
  );

  const [activeFilter, setActiveFilter] = useState<ProjectFilterId>("all");
  const [carouselState, setCarouselState] = useState<{
    index: number;
    direction: number;
    tick: number;
  }>({ index: 0, direction: 0, tick: 0 });

  const trackRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<ReturnType<typeof animate> | null>(null);
  const lastAnimatedTickRef = useRef(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const visibleProjects = useMemo(
    () => filterProjects(activeFilter),
    [activeFilter],
  );

  const counts = useMemo(
    () => ({
      all: filterProjects("all").length,
      current: filterProjects("current").length,
      previous: filterProjects("previous").length,
    }),
    [],
  );

  const total = visibleProjects.length;
  const safeIndex = wrapCircularIndex(carouselState.index, total);
  const visibleSlots = Math.min(responsiveVisibleCount, Math.max(total, 1));
  const canNavigate = total > 1;
  const bufferSlots = canNavigate ? visibleSlots + 2 : visibleSlots;
  const stepPercent = 100 / bufferSlots;
  const restPercent = canNavigate ? -stepPercent : 0;

  const renderedSlides = useMemo(() => {
    if (total === 0) {
      return [];
    }

    const startOffset = canNavigate ? -1 : 0;
    const endOffset = canNavigate ? visibleSlots + 1 : visibleSlots;
    const slides = [];

    for (let offset = startOffset; offset < endOffset; offset += 1) {
      const projectIndex = wrapCircularIndex(safeIndex + offset, total);
      slides.push({
        offset,
        projectIndex,
        project: visibleProjects[projectIndex],
      });
    }

    return slides;
  }, [canNavigate, safeIndex, total, visibleProjects, visibleSlots]);

  useLayoutEffect(() => {
    const trackEl = trackRef.current;
    if (!trackEl) {
      return;
    }

    animationRef.current?.stop();

    const hasNewNavigation =
      carouselState.tick > 0 &&
      carouselState.tick !== lastAnimatedTickRef.current &&
      canNavigate &&
      !prefersReducedMotion;

    lastAnimatedTickRef.current = carouselState.tick;

    if (!hasNewNavigation || carouselState.direction === 0) {
      trackEl.style.transform = `translateX(${restPercent}%)`;
      return;
    }

    const startPercent =
      carouselState.direction > 0 ? 0 : -(2 * stepPercent);

    animationRef.current = animate(
      trackEl,
      { transform: [`translateX(${startPercent}%)`, `translateX(${restPercent}%)`] },
      { duration: SLIDE_DURATION_S, ease: MOTION_EASING },
    );

    return () => {
      animationRef.current?.stop();
    };
  }, [
    canNavigate,
    carouselState.direction,
    carouselState.tick,
    prefersReducedMotion,
    restPercent,
    stepPercent,
  ]);

  const handleFilterChange = (filterId: ProjectFilterId) => {
    setActiveFilter(filterId);
    setCarouselState({ index: 0, direction: 0, tick: 0 });
  };

  const handlePrevious = useCallback(() => {
    if (total <= 1) {
      return;
    }
    setCarouselState((previous) => ({
      index: wrapCircularIndex(previous.index - 1, total),
      direction: -1,
      tick: previous.tick + 1,
    }));
  }, [total]);

  const handleNext = useCallback(() => {
    if (total <= 1) {
      return;
    }
    setCarouselState((previous) => ({
      index: wrapCircularIndex(previous.index + 1, total),
      direction: 1,
      tick: previous.tick + 1,
    }));
  }, [total]);

  const handleSelectStart = useCallback(
    (targetIndex: number) => {
      if (total <= 1) {
        return;
      }
      const normalized = wrapCircularIndex(targetIndex, total);
      if (normalized === safeIndex) {
        return;
      }

      const forwardDist = (normalized - safeIndex + total) % total;
      const backwardDist = (safeIndex - normalized + total) % total;
      const direction = forwardDist <= backwardDist ? 1 : -1;

      setCarouselState((previous) => ({
        index: normalized,
        direction: forwardDist === 1 || backwardDist === 1 ? direction : 0,
        tick: previous.tick + 1,
      }));
    },
    [safeIndex, total],
  );

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    if (!canNavigate || event.touches.length !== 1) {
      touchStartRef.current = null;
      return;
    }
    const touch = event.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (!canNavigate || !touchStartRef.current || event.changedTouches.length === 0) {
      touchStartRef.current = null;
      return;
    }
    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - touchStartRef.current.x;
    const deltaY = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (
      Math.abs(deltaX) >= SWIPE_THRESHOLD_PX &&
      Math.abs(deltaX) > Math.abs(deltaY) * 1.2
    ) {
      if (deltaX < 0) {
        handleNext();
      } else {
        handlePrevious();
      }
    }
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="All projects carousel"
      className="space-y-6 sm:space-y-8"
    >
      {/* Filter Tabs + Carousel Previous/Next Controls */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Filter projects by status"
          className="inline-flex w-fit flex-wrap items-center gap-1.5 rounded-xl border border-border bg-bg-secondary p-1.5"
        >
          {PROJECT_FILTERS.map((filter) => {
            const isSelected = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => handleFilterChange(filter.id)}
                aria-pressed={isSelected}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 focus-ring sm:text-sm",
                  isSelected
                    ? "border border-border-accent/65 bg-surface-elevated text-text-primary [box-shadow:var(--shadow-card-inset)]"
                    : "border border-transparent text-text-secondary hover:bg-surface/70 hover:text-text-primary",
                )}
              >
                <span>{filter.label}</span>
                <span
                  className={cn(
                    "rounded-md px-1.5 py-0.5 text-[0.6875rem] tabular-nums",
                    isSelected
                      ? "bg-accent/15 text-accent-secondary"
                      : "bg-bg text-text-muted",
                  )}
                >
                  {counts[filter.id]}
                </span>
              </button>
            );
          })}
        </div>

        {canNavigate && (
          <span
            aria-live="polite"
            className="text-xs font-medium text-text-muted tabular-nums"
          >
            Showing {visibleSlots} of {total} &middot; Start{" "}
            <span className="text-text-primary">
              {safeIndex + 1}/{total}
            </span>
          </span>
        )}
      </div>

      {/* Responsive Looping Card Track (4 cards on desktop, 2 on tablet, 1 on mobile) */}
      {total > 0 ? (
        <div className="relative">
          {canNavigate && (
            <>
              <button
                type="button"
                onClick={handlePrevious}
                aria-label="Previous project"
                className="absolute top-1/2 left-1.5 z-30 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border-accent/65 bg-bg-secondary/95 text-text-primary shadow-md backdrop-blur-md transition-[transform,colors,border-color,box-shadow] duration-150 hover:scale-105 hover:border-accent-secondary hover:bg-surface-elevated active:scale-95 focus-ring sm:-left-3.5 sm:h-11 sm:w-11 xl:-left-5"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next project"
                className="absolute top-1/2 right-1.5 z-30 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border-accent/65 bg-bg-secondary/95 text-text-primary shadow-md backdrop-blur-md transition-[transform,colors,border-color,box-shadow] duration-150 hover:scale-105 hover:border-accent-secondary hover:bg-surface-elevated active:scale-95 focus-ring sm:-right-3.5 sm:h-11 sm:w-11 xl:-right-5"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}

          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="-mx-2.5 overflow-hidden py-2 xl:-mx-3"
          >
            <div
              ref={trackRef}
              className="flex items-stretch"
              style={{
                width: `${(bufferSlots / visibleSlots) * 100}%`,
                transform: `translateX(${restPercent}%)`,
              }}
            >
              {renderedSlides.map(({ offset, projectIndex, project }) => {
                const isOffscreen =
                  canNavigate && (offset < 0 || offset >= visibleSlots);
                return (
                  <div
                    key={`${activeFilter}-${offset}-${project.slug}`}
                    aria-hidden={isOffscreen || undefined}
                    inert={isOffscreen || undefined}
                    className="flex shrink-0 items-stretch px-2.5 xl:px-3"
                    style={{ width: `${stepPercent}%` }}
                  >
                    <div className="flex w-full flex-col">
                      <ProjectCard
                        project={project}
                        index={projectIndex}
                        disableEntranceAnimation
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-border bg-bg-secondary p-8 text-center text-sm text-text-muted">
          No projects match this filter right now.
        </div>
      )}

      {/* Carousel Position Indicators */}
      {canNavigate && (
        <div className="flex items-center justify-center gap-2 pt-1">
          {visibleProjects.map((project, idx) => {
            const isActive = idx === safeIndex;
            return (
              <button
                key={project.slug}
                type="button"
                onClick={() => handleSelectStart(idx)}
                aria-label={`Show projects starting at ${project.title}`}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "h-2 cursor-pointer rounded-full transition-all duration-200 focus-ring",
                  isActive
                    ? "w-7 bg-accent"
                    : "w-2 bg-border hover:bg-accent-secondary/60",
                )}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
