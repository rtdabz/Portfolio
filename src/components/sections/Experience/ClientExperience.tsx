"use client";

import { motion } from "motion/react";
import { Briefcase, Clock, Globe, Terminal } from "lucide-react";
import type { ClientExperienceEntry } from "@/data/experience";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import {
  MOTION_EASING,
  VIEWPORT_CONFIG,
  createFadeSlideUpVariants,
  reducedMotionVariants,
} from "@/lib/animations";

interface ClientExperienceProps {
  heading: string;
  entries: readonly ClientExperienceEntry[];
}

export function ClientExperience({ heading, entries }: ClientExperienceProps) {
  const prefersReducedMotion = useReducedMotionPreference();

  if (entries.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4 sm:space-y-5">
      <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-text-muted">
        {heading}
      </h3>

      <div className="space-y-5">
        {entries.map((entry, index) => {
          const cardVariants = prefersReducedMotion
            ? reducedMotionVariants
            : createFadeSlideUpVariants({
                distance: 14,
                duration: 0.45,
                delay: index * 0.06,
              });

          return (
            <motion.article
              key={entry.id}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              variants={cardVariants}
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : {
                      y: -2,
                      transition: { duration: 0.18, ease: MOTION_EASING },
                    }
              }
              className="group rounded-2xl border border-border-accent/55 border-t-accent/65 bg-surface p-5 [box-shadow:var(--shadow-card-accent-inset)] transition-[color,background-color,border-color] duration-200 hover:border-border-accent hover:bg-surface-elevated/85 sm:p-6"
            >
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-8">
                {/* Left Metadata Column — Engagement Context, Role & Details */}
                <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:border-r lg:border-border/70 lg:pr-6">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-accent-secondary">
                    <Briefcase className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{entry.context}</span>
                  </span>

                  <p className="text-sm font-semibold leading-snug text-text-primary">
                    {entry.role}
                  </p>

                  <dl className="w-full space-y-2 border-t border-border/70 pt-3 text-xs text-text-secondary">
                    <div className="flex items-center gap-2">
                      <dt className="sr-only">Client</dt>
                      <Globe
                        className="h-3.5 w-3.5 shrink-0 text-accent-secondary"
                        aria-hidden="true"
                      />
                      <dd>{entry.client}</dd>
                    </div>

                    <div className="flex items-center gap-2">
                      <dt className="sr-only">Duration</dt>
                      <Clock
                        className="h-3.5 w-3.5 shrink-0 text-accent-secondary"
                        aria-hidden="true"
                      />
                      <dd>{entry.duration}</dd>
                    </div>

                    <div className="flex items-center gap-2">
                      <dt className="sr-only">Development Environment</dt>
                      <Terminal
                        className="h-3.5 w-3.5 shrink-0 text-accent-secondary"
                        aria-hidden="true"
                      />
                      <dd>
                        Development Environment:{" "}
                        <span className="font-medium text-text-primary">
                          {entry.environment}
                        </span>
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Right Detail Column — Project Title, Summary & Key Contributions */}
                <div className="space-y-4 lg:col-span-8">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 className="text-lg font-semibold tracking-[-0.015em] text-text-primary sm:text-xl">
                        {entry.project}
                      </h4>
                      <p className="mt-0.5 text-xs font-medium text-text-muted sm:text-[0.8125rem]">
                        {entry.client}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-border-accent/50 bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent-secondary">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>Client Project</span>
                    </span>
                  </div>

                  <p className="max-w-[66ch] text-sm leading-[1.68] text-text-secondary sm:text-[0.9375rem]">
                    {entry.summary}
                  </p>

                  <div className="border-t border-border/80 pt-3.5">
                    <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-text-muted">
                      {entry.contributionsHeading}
                    </p>

                    <ul
                      aria-label={`${entry.project} key contributions`}
                      className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-2"
                    >
                      {entry.contributions.map((contribution) => (
                        <li
                          key={contribution}
                          className="flex items-start gap-2 text-sm leading-relaxed text-text-secondary"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                          <span>{contribution}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
