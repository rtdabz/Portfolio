"use client";

import { useCallback } from "react";
import {
  Briefcase,
  Building2,
  Calendar,
  Code2,
  Globe,
  Layers,
  Monitor,
  Sparkles,
  Terminal,
} from "lucide-react";
import { TechnologiesTicker } from "@/components/ui/technologies-ticker";
import { MilestoneVisual } from "@/components/sections/Experience/MilestoneVisual";
import {
  SaasCarousel,
  type SaasCarouselRenderHelpers,
  type SaasCarouselSlideMeta,
} from "@/components/ui/saas-carousel";
import type { JourneyMilestone, JourneyMilestoneIconKey } from "@/types/portfolio";

interface JourneyCarouselProps {
  milestones: readonly JourneyMilestone[];
}

function CategoryIcon({ id }: { id: JourneyMilestoneIconKey }) {
  const iconClass = "h-3.5 w-3.5 shrink-0";

  switch (id) {
    case "client":
      return <Briefcase className={iconClass} aria-hidden="true" />;
    case "scheduling":
      return <Code2 className={iconClass} aria-hidden="true" />;
    case "pos":
      return <Monitor className={iconClass} aria-hidden="true" />;
    case "records":
      return <Building2 className={iconClass} aria-hidden="true" />;
    case "ai":
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case "project":
      return <Layers className={iconClass} aria-hidden="true" />;
  }
}

/**
 * Automatic SaaS-style featured milestone carousel powered by the shared
 * SaasCarousel design system.
 */
export function JourneyCarousel({ milestones }: JourneyCarouselProps) {
  const getItemMeta = useCallback(
    (milestone: JourneyMilestone): SaasCarouselSlideMeta => ({
      id: milestone.id,
      label: milestone.title,
      contextLabel: milestone.groupLabel,
      slideAriaLabelPrefix: "Milestone",
    }),
    [],
  );

  const renderMedia = useCallback(
    (
      milestone: JourneyMilestone,
      { formattedPosition, onPauseChange }: SaasCarouselRenderHelpers,
    ) => (
      <MilestoneVisual
        milestone={milestone}
        formattedPosition={formattedPosition}
        onGalleryOpenChange={onPauseChange}
      />
    ),
    [],
  );

  const renderDetails = useCallback(
    (milestone: JourneyMilestone) => (
      <>
        <div className="space-y-4">
          {/* Category, Date & Status Row */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-accent-secondary">
                <CategoryIcon id={milestone.icon} />
                <span>{milestone.category}</span>
              </span>

              <span aria-hidden="true" className="text-border">
                •
              </span>

              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-text-muted">
                <Calendar
                  className="h-3.5 w-3.5 shrink-0 text-accent-secondary/80"
                  aria-hidden="true"
                />
                <span>{milestone.date}</span>
              </span>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg px-2.5 py-0.5 text-xs font-medium text-text-secondary">
              <span
                className="h-1.5 w-1.5 rounded-full bg-accent"
                aria-hidden="true"
              />
              <span>{milestone.status}</span>
            </span>
          </div>

          {/* Title, Subtitle & Role */}
          <div className="space-y-1.5">
            <h3 className="text-xl font-semibold tracking-[-0.02em] text-text-primary sm:text-2xl">
              {milestone.title}
            </h3>

            {milestone.subtitle && (
              <p className="text-xs font-medium leading-relaxed text-text-muted sm:text-[0.8125rem]">
                {milestone.subtitle}
              </p>
            )}

            <p className="pt-0.5 text-sm font-medium leading-snug text-accent-secondary">
              {milestone.role}
            </p>
          </div>

          {/* Short Description / Summary */}
          <p className="max-w-[62ch] text-sm leading-[1.68] text-text-secondary sm:text-[0.9375rem]">
            {milestone.description}
          </p>

          {/* Verified Contributions */}
          {milestone.contributions.length > 0 && (
            <div className="border-t border-border/75 pt-4">
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-text-muted">
                {milestone.contributionsHeading ?? "Key Contributions"}
              </p>

              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-x-5">
                {milestone.contributions.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm leading-relaxed text-text-secondary"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Footer Details: Client / Environment & Technologies */}
        <div className="space-y-3 border-t border-border/80 pt-4">
          {(milestone.client || milestone.environment) && (
            <dl className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-text-secondary">
              {milestone.client && (
                <div className="inline-flex items-center gap-1.5">
                  <dt className="sr-only">Client</dt>
                  <Globe
                    className="h-3.5 w-3.5 shrink-0 text-accent-secondary"
                    aria-hidden="true"
                  />
                  <dd>{milestone.client}</dd>
                </div>
              )}

              {milestone.environment && (
                <div className="inline-flex items-center gap-1.5">
                  <dt className="sr-only">Development Environment</dt>
                  <Terminal
                    className="h-3.5 w-3.5 shrink-0 text-accent-secondary"
                    aria-hidden="true"
                  />
                  <dd>
                    Development Environment:{" "}
                    <span className="font-medium text-text-primary">
                      {milestone.environment}
                    </span>
                  </dd>
                </div>
              )}
            </dl>
          )}

          {milestone.technologies.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-text-muted">
                {milestone.environment ? "Environment" : "Technologies Used"}
              </p>

              <TechnologiesTicker
                itemId={milestone.id}
                title={milestone.title}
                technologies={milestone.technologies}
              />
            </div>
          )}
        </div>
      </>
    ),
    [],
  );

  return (
    <SaasCarousel
      items={milestones}
      getItemMeta={getItemMeta}
      ariaLabel="Development journey milestones"
      paginationAriaLabel="Choose a milestone"
      renderMedia={renderMedia}
      renderDetails={renderDetails}
    />
  );
}
