"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { useInView } from "motion/react";
import { TechnologyLogo } from "@/components/icons/TechnologyLogo";
import { useMediaQuery } from "@/hooks/use-media-query";
import { usePageVisible } from "@/hooks/use-page-visible";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";

interface TechnologiesTickerProps {
  itemId: string;
  title: string;
  technologies: readonly string[];
}

const PIXELS_PER_SECOND = 68;

const TAG_CLASS_NAME =
  "inline-flex h-8 shrink-0 items-center gap-2 rounded-lg border border-border-accent/50 bg-accent/[0.08] px-3 text-xs font-medium whitespace-nowrap text-text-primary [box-shadow:var(--shadow-card-inset)]";

function getUniqueTechnologies(technologies: readonly string[]): string[] {
  const seen = new Set<string>();
  const unique: string[] = [];

  for (const rawTech of technologies) {
    const trimmed = rawTech.trim();
    if (!trimmed) {
      continue;
    }

    const normalized = trimmed.toLowerCase();
    if (!seen.has(normalized)) {
      seen.add(normalized);
      unique.push(trimmed);
    }
  }

  return unique;
}

/**
 * Dynamic technology tag display:
 * - 1 unique technology: centered and static with no duplication or animation.
 * - 2+ unique technologies: seamless infinite horizontal marquee duplicating
 *   complete sequences cleanly, pausing on hover, and falling back to a static
 *   wrapped list under reduced motion.
 */
export function TechnologiesTicker({
  itemId,
  title,
  technologies,
}: TechnologiesTickerProps) {
  const prefersReducedMotion = useReducedMotionPreference();
  const hasFinePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const isPageVisible = usePageVisible();
  const viewportRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(viewportRef);
  const sequenceRef = useRef<HTMLDivElement>(null);

  const uniqueTechnologies = useMemo(
    () => getUniqueTechnologies(technologies),
    [technologies],
  );
  const count = uniqueTechnologies.length;
  const shouldAnimate = count > 1 && hasFinePointer && !prefersReducedMotion;

  const fallbackRepeats = count > 0 ? Math.max(2, Math.ceil(6 / count)) : 1;
  const fallbackDuration = Number(
    Math.max(8, count * fallbackRepeats * 1.5).toFixed(2),
  );

  const [metrics, setMetrics] = useState<{
    itemId: string;
    repeatsPerHalf: number;
    durationSeconds: number;
  }>(() => ({
    itemId,
    repeatsPerHalf: fallbackRepeats,
    durationSeconds: fallbackDuration,
  }));

  useEffect(() => {
    if (!shouldAnimate) {
      return;
    }

    const viewportEl = viewportRef.current;
    const sequenceEl = sequenceRef.current;
    if (!viewportEl || !sequenceEl) {
      return;
    }

    const updateMetrics = () => {
      const viewportWidth = viewportEl.clientWidth;
      const sequenceWidth = sequenceEl.scrollWidth;
      if (viewportWidth <= 0 || sequenceWidth <= 0) {
        return;
      }

      const nextRepeats = Math.max(1, Math.ceil(viewportWidth / sequenceWidth));
      const halfTrackWidth = nextRepeats * sequenceWidth;
      const nextDuration = Number(
        Math.max(5, halfTrackWidth / PIXELS_PER_SECOND).toFixed(2),
      );

      setMetrics((previous) =>
        previous.itemId === itemId &&
        previous.repeatsPerHalf === nextRepeats &&
        previous.durationSeconds === nextDuration
          ? previous
          : {
              itemId,
              repeatsPerHalf: nextRepeats,
              durationSeconds: nextDuration,
            },
      );
    };

    const observer = new ResizeObserver(updateMetrics);
    observer.observe(viewportEl);
    observer.observe(sequenceEl);

    return () => {
      observer.disconnect();
    };
  }, [itemId, shouldAnimate, uniqueTechnologies]);

  if (count === 0) {
    return null;
  }

  // Single unique technology: centered, static, no duplication or animation.
  if (count === 1) {
    const singleTech = uniqueTechnologies[0];

    return (
      <div ref={viewportRef} className="flex w-full items-center justify-center py-0.5">
        <ul
          aria-label={`${title} technologies`}
          className="flex items-center justify-center"
        >
          <li className={TAG_CLASS_NAME}>
            <TechnologyLogo name={singleTech} decorative />
            <span>{singleTech}</span>
          </li>
        </ul>
      </div>
    );
  }

  // Touch devices and reduced motion: readable tags without duplicate animated DOM.
  if (!shouldAnimate) {
    return (
      <div ref={viewportRef} className="w-full">
        <ul
          aria-label={`${title} technologies`}
          className="flex flex-wrap gap-2"
        >
          {uniqueTechnologies.map((tech) => (
            <li key={tech} className={TAG_CLASS_NAME}>
              <TechnologyLogo name={tech} decorative />
              <span>{tech}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  const activeRepeats =
    metrics.itemId === itemId ? metrics.repeatsPerHalf : fallbackRepeats;
  const activeDuration =
    metrics.itemId === itemId ? metrics.durationSeconds : fallbackDuration;

  const halfSequences = Array.from({ length: activeRepeats });

  return (
    <div ref={viewportRef} className="w-full overflow-hidden">
      {/* Canonical unique technology list for screen readers */}
      <ul aria-label={`${title} technologies`} className="sr-only">
        {uniqueTechnologies.map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>

      <div
        aria-hidden="true"
        className="journey-ticker-viewport journey-ticker-mask w-full overflow-hidden py-0.5"
      >
        <div
          key={`tech-${itemId}`}
          style={{
            "--ticker-duration": `${activeDuration}s`,
            "--ticker-play-state": isInView && isPageVisible ? "running" : "paused",
          } as CSSProperties}
          className="journey-ticker-track flex w-max flex-nowrap items-center"
        >
          {[0, 1].map((copyIndex) => (
            <div
              key={copyIndex}
              className="flex shrink-0 flex-nowrap items-center"
            >
              {halfSequences.map((_, seqIdx) => (
                <div
                  key={seqIdx}
                  ref={copyIndex === 0 && seqIdx === 0 ? sequenceRef : undefined}
                  className="flex shrink-0 flex-nowrap items-center gap-2.5 pr-2.5"
                >
                  {uniqueTechnologies.map((tech) => (
                    <span
                      key={`${copyIndex}-${seqIdx}-${tech}`}
                      className={TAG_CLASS_NAME}
                    >
                      <TechnologyLogo name={tech} decorative />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
