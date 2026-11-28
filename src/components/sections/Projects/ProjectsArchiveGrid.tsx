"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/sections/Projects/ProjectCard";
import {
  PROJECT_FILTERS,
  filterProjects,
  type ProjectFilterId,
} from "@/data/projects";
import { cn } from "@/lib/cn";

export function ProjectsArchiveGrid() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterId>("all");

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

  return (
    <div className="space-y-6 sm:space-y-8">
      <div
        role="group"
        aria-label="Filter projects by status"
        className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-border bg-bg-secondary p-1.5"
      >
        {PROJECT_FILTERS.map((filter) => {
          const isSelected = activeFilter === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActiveFilter(filter.id)}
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

      <div
        className={cn(
          "grid grid-cols-1 gap-5 md:grid-cols-2 xl:gap-6",
          visibleProjects.length === 4 && "lg:grid-cols-4",
          visibleProjects.length > 4 && "lg:grid-cols-3",
        )}
      >
        {visibleProjects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>
    </div>
  );
}
