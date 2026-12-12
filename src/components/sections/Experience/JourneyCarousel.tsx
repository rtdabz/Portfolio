"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { animate, motion, useInView, useMotionValue } from "motion/react";
import { TechnologyLogo } from "@/components/icons/TechnologyLogo";
import { usePageVisible } from "@/hooks/use-page-visible";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { wrapCircularIndex } from "@/lib/carousel";
import type { JourneyMilestone } from "@/types/portfolio";
import { MilestoneVisual } from "./MilestoneVisual";

const spring = { type: "spring", stiffness: 235, damping: 29 } as const;
const control = "focus-ring inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-bg-secondary text-text-secondary hover:border-border-accent hover:text-accent-secondary";
const numberLabel = (value: number) => String(value).padStart(2, "0");

interface JourneyCarouselProps {
  milestones: readonly JourneyMilestone[];
}

export function JourneyCarousel({ milestones }: JourneyCarouselProps) {
  const region = useRef<HTMLDivElement>(null);
  const dragged = useRef(false);
  const dragX = useMotionValue(0);
  const visible = useInView(region);
  const pageVisible = usePageVisible();
  const reduced = useReducedMotionPreference();
  const [position, setPosition] = useState(0);
  const [focused, setFocused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [lightbox, setLightbox] = useState(false);
  const total = milestones.length;
  const active = wrapCircularIndex(position, total);
  const rotating = total > 1 && visible && pageVisible && !reduced &&
    !focused && !dragging && !expanded && !lightbox;

  useEffect(() => {
    if (!rotating) return;
    const timer = window.setTimeout(() => setPosition(value => value + 1), 3000);
    return () => window.clearTimeout(timer);
  }, [position, rotating]);

  if (!total) return null;

  function move(steps: number) {
    if (lightbox || !steps || total < 2) return;
    setPosition(value => value + steps);
  }

  return (
    <div
      ref={region}
      tabIndex={-1}
      className="focus-ring rounded-xl"
      role="region"
      aria-label="Development journey milestones"
      aria-roledescription="carousel"
      onFocus={event => setFocused(event.target.matches(":focus-visible"))}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      onKeyDown={event => {
        if (lightbox || event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        setFocused(true);
        if (event.target instanceof HTMLButtonElement && event.target.querySelector("img")) {
          region.current?.focus({ preventScroll: true });
        }
        move(event.key === "ArrowLeft" ? -1 : 1);
      }}
    >
      <motion.div
        className="relative flex touch-pan-y items-center justify-center overflow-x-clip py-5 select-none sm:py-8"
        onPointerDownCapture={event => {
          if (lightbox || !event.isPrimary || event.button !== 0) return;
          dragged.current = false;
          (event.target as Element).setPointerCapture(event.pointerId);
        }}
        onLostPointerCapture={() => setDragging(false)}
        onClickCapture={event => {
          if (dragged.current && event.detail > 0) {
            event.preventDefault();
            event.stopPropagation();
          }
        }}
        onPan={(_, { offset }) => {
          if (lightbox || total < 2 || Math.abs(offset.x) < 6) return;
          if (!dragged.current && Math.abs(offset.y) > Math.abs(offset.x)) return;
          setDragging(true);
          dragged.current = true;
          if (!reduced) dragX.set(Math.max(-100, Math.min(100, offset.x * 0.45)));
        }}
        onPanEnd={(event, { offset, velocity }) => {
          setDragging(false);
          animate(dragX, 0, spring);
          if (event.type === "pointercancel" || Math.abs(offset.y) > Math.abs(offset.x)) return;
          if (Math.abs(offset.x) > 42 || (Math.abs(offset.x) > 12 && Math.abs(velocity.x) > 450)) {
            dragged.current = true;
            move(offset.x < 0 ? 1 : -1);
          }
        }}
      >
        <motion.div
          style={{ x: dragX }}
          className="relative aspect-video w-[76%] sm:w-[62%] lg:w-[54%]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-full mt-2.5 h-5 -translate-y-1/2 sm:mt-4 sm:h-8"
            style={{
              background: "radial-gradient(ellipse 38% 20%, var(--color-accent), transparent), radial-gradient(ellipse closest-side, var(--color-accent), transparent)",
              opacity: 0.55,
              filter: "blur(3px)",
            }}
          />
          {/* Keep a hidden slot on each edge so the same image travels through
              the center, including across the last-to-first boundary. */}
          {(total === 1 ? [0] : [-2, -1, 0, 1, 2]).map(offset => {
            const slot = position + offset;
            const index = wrapCircularIndex(slot, total);
            const milestone = milestones[index];
            const center = offset === 0;
            const hidden = Math.abs(offset) > 1;
            return (
              <motion.div
                key={slot}
                inert={hidden}
                initial={false}
                animate={{
                  x: `${offset * 76}%`,
                  y: center ? "0%" : "3%",
                  scale: center ? 1 : 0.76,
                  rotateY: Math.sign(offset) * 26,
                  opacity: hidden ? 0 : 1,
                }}
                transition={reduced ? { duration: 0 } : spring}
                style={{ transformPerspective: "var(--journey-depth)", zIndex: 3 - Math.abs(offset) }}
                className="absolute inset-0 rounded-xl [--journey-depth:1700px] lg:[--journey-depth:1250px]"
              >
                <MilestoneVisual
                  milestone={milestone}
                  formattedPosition={numberLabel(index + 1)}
                  onSelect={center ? undefined : () => move(offset)}
                  onGalleryOpenChange={setLightbox}
                />
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 z-20 rounded-xl motion-safe:transition-all motion-safe:duration-500 ${center
                    ? "shadow-[0_8px_16px_-8px_rgb(0_0_0/0.7)] ring-1 ring-accent/40"
                    : "bg-bg/45 shadow-[0_10px_24px_-8px_rgb(0_0_0/0.6)]"}`}
                />
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>

      {total > 1 && (
        <div className="flex items-center justify-center gap-2 sm:gap-4">
          <button type="button" className={control} aria-label="Previous milestone" onClick={() => move(-1)}>
            <ChevronLeft className="size-5" />
          </button>
          <div role="group" aria-label="Choose a milestone" className="flex items-center">
            {milestones.map((item, index) => (
              <button
                type="button"
                key={item.id}
                aria-label={`View milestone ${index + 1}: ${item.title}`}
                aria-current={index === active ? "true" : undefined}
                className="focus-ring flex h-10 w-7 cursor-pointer items-center justify-center rounded-md"
                onClick={() => {
                  const forward = wrapCircularIndex(index - active, total);
                  move(forward > total / 2 ? forward - total : forward);
                }}
              >
                <span className={`h-1.5 rounded-full motion-safe:transition-all ${index === active ? "w-6 bg-accent" : "w-1.5 bg-text-muted/60"}`} />
              </button>
            ))}
          </div>
          <button type="button" className={control} aria-label="Next milestone" onClick={() => move(1)}>
            <ChevronRight className="size-5" />
          </button>
        </div>
      )}

      <div className="mx-auto mt-6 grid max-w-4xl sm:mt-8" aria-live={rotating ? "off" : "polite"}>
        {/* Sharing one grid cell reserves space for the longest caption. */}
        {milestones.map((item, index) => (
          <article
            key={item.id}
            aria-hidden={index !== active}
            inert={index !== active}
            className={`col-start-1 row-start-1 min-w-0 space-y-3 motion-safe:transition-opacity motion-safe:duration-300 ${index === active ? "opacity-100" : "opacity-0"}`}
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-text-muted">
              <span className="font-semibold tracking-[0.08em] text-accent-secondary uppercase">{item.category}</span>
              <span>{item.date}</span>
              <span className="sr-only font-mono tabular-nums sm:not-sr-only sm:ml-auto">{numberLabel(index + 1)} / {numberLabel(total)}</span>
            </div>
            <h3 className="text-xl font-semibold tracking-[-0.02em] text-text-primary sm:text-2xl">{item.title}</h3>
            <p className="leading-relaxed text-text-secondary">{item.description}</p>
          </article>
        ))}
      </div>
      <details
        className="milestone group mx-auto mt-4 max-w-4xl border-t border-border"
        onToggle={event => setExpanded(event.currentTarget.open)}
      >
        <summary className="focus-ring flex cursor-pointer list-none items-center justify-between gap-4 rounded-sm py-4 text-sm font-medium text-accent-secondary [&::-webkit-details-marker]:hidden">
          <span className="grid">
            {milestones.map((item, index) => (
              <span
                key={item.id}
                className="col-start-1 row-start-1 self-center"
                style={{ visibility: index === active ? "visible" : "hidden" }}
              >
                {item.role}
              </span>
            ))}
          </span>
          <ChevronDown className="size-4 shrink-0 group-open:rotate-180 motion-safe:transition-transform" />
        </summary>
        <MilestoneDetails item={milestones[active]} />
      </details>
    </div>
  );
}

function MilestoneDetails({ item }: { item: JourneyMilestone }) {
  return (
    <div className="space-y-3 pb-4 text-sm text-text-secondary">
      {item.subtitle && <p>{item.subtitle}</p>}
      {item.client && item.client !== item.subtitle && <p>{item.client}</p>}
      {item.contributions.length > 0 && (
        <ul className="list-disc space-y-1 pl-5 marker:text-accent-secondary">
          {item.contributions.map(contribution => <li key={contribution}>{contribution}</li>)}
        </ul>
      )}
      <ul aria-label="Technologies" className="flex flex-wrap gap-x-5 gap-y-3 pt-1 font-medium">
        {item.technologies.map(name => (
          <li key={name} className="inline-flex items-center gap-2">
            <TechnologyLogo name={name} className="size-5" />
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}
