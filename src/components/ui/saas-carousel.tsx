"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
  type TouchEvent,
} from "react";
import { AnimatePresence, motion, useInView, type Variants } from "motion/react";
import { usePageVisible } from "@/hooks/use-page-visible";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import {
  MOTION_EASING,
  VIEWPORT_CONFIG,
  createFadeSlideUpVariants,
  reducedMotionVariants,
} from "@/lib/animations";
import { wrapCircularIndex } from "@/lib/carousel";
import { cn } from "@/lib/cn";

const AUTOPLAY_INTERVAL_MS = 5000;
const SLIDE_OFFSET_PX = 28;
const SWIPE_THRESHOLD_PX = 42;

const slideVariants: Variants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? SLIDE_OFFSET_PX : -SLIDE_OFFSET_PX,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? -SLIDE_OFFSET_PX : SLIDE_OFFSET_PX,
  }),
};

export interface SaasCarouselSlideMeta {
  id: string;
  label: string;
  contextLabel: string;
  slideAriaLabelPrefix: string;
}

export interface SaasCarouselRenderHelpers {
  activeIndex: number;
  formattedPosition: string;
  onPauseChange: (isPaused: boolean) => void;
}

interface SaasCarouselProps<T> {
  items: readonly T[];
  getItemMeta: (item: T) => SaasCarouselSlideMeta;
  ariaLabel: string;
  paginationAriaLabel: string;
  renderMedia: (item: T, helpers: SaasCarouselRenderHelpers) => ReactNode;
  renderDetails: (item: T, helpers: SaasCarouselRenderHelpers) => ReactNode;
}

/**
 * Shared SaaS-style automatic featured carousel used across Journey and Selected Work.
 * Provides 5-second looping while visible, pausing for focus, touch and reduced motion,
 * synchronized slide transitions, touch swipe, and minimal clickable pagination pills.
 */
export function SaasCarousel<T>({
  items,
  getItemMeta,
  ariaLabel,
  paginationAriaLabel,
  renderMedia,
  renderDetails,
}: SaasCarouselProps<T>) {
  const prefersReducedMotion = useReducedMotionPreference();
  const isPageVisible = usePageVisible();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const [{ index, direction }, setSlideState] = useState({
    index: 0,
    direction: 1,
  });
  const [resetTick, setResetTick] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isTouching, setIsTouching] = useState(false);
  const [isExternallyPaused, setIsExternallyPaused] = useState(false);

  const total = items.length;
  const activeIndex = wrapCircularIndex(index, total);
  const activeItem = items[activeIndex] ?? null;

  const formattedCurrent = String(activeIndex + 1).padStart(2, "0");
  const formattedTotal = String(total).padStart(2, "0");

  const goToIndex = useCallback(
    (targetIndex: number) => {
      if (total <= 1) {
        return;
      }

      const normalized = wrapCircularIndex(targetIndex, total);
      setResetTick((tick) => tick + 1);

      if (normalized === activeIndex) {
        return;
      }

      setSlideState({
        index: normalized,
        direction: normalized > activeIndex ? 1 : -1,
      });
    },
    [activeIndex, total],
  );

  const stepSlide = useCallback(
    (step: -1 | 1) => {
      if (total <= 1) {
        return;
      }

      setResetTick((tick) => tick + 1);
      setSlideState((previous) => ({
        index: wrapCircularIndex(previous.index + step, total),
        direction: step,
      }));
    },
    [total],
  );

  const handlePauseChange = useCallback((isPaused: boolean) => {
    setIsExternallyPaused(isPaused);
    if (!isPaused) {
      setIsHovered(false);
      setResetTick((tick) => tick + 1);
    }
  }, []);

  useEffect(() => {
    if (
      total <= 1 ||
      prefersReducedMotion ||
      isHovered ||
      isFocused ||
      isTouching ||
      !isPageVisible ||
      !isInView ||
      isExternallyPaused
    ) {
      return;
    }

    const timerId = window.setTimeout(() => {
      setSlideState((previous) => ({
        index: wrapCircularIndex(previous.index + 1, total),
        direction: 1,
      }));
    }, AUTOPLAY_INTERVAL_MS);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [
    activeIndex,
    isExternallyPaused,
    isHovered,
    isFocused,
    isTouching,
    isPageVisible,
    isInView,
    prefersReducedMotion,
    resetTick,
    total,
  ]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (total <= 1 || isExternallyPaused) {
      return;
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepSlide(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      stepSlide(1);
    }
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    if (total <= 1 || isExternallyPaused || event.touches.length !== 1) {
      touchStartRef.current = null;
      return;
    }

    setIsTouching(true);
    const touch = event.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    setIsTouching(false);
    if (total <= 1 || !touchStartRef.current || event.changedTouches.length === 0) {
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
      stepSlide(deltaX < 0 ? 1 : -1);
    }
  };

  if (!activeItem) {
    return null;
  }

  const activeMeta = getItemMeta(activeItem);
  const helpers: SaasCarouselRenderHelpers = {
    activeIndex,
    formattedPosition: formattedCurrent,
    onPauseChange: handlePauseChange,
  };

  const containerVariants = prefersReducedMotion
    ? reducedMotionVariants
    : createFadeSlideUpVariants({ distance: 14, duration: 0.45 });

  return (
    <motion.div
      ref={containerRef}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      variants={containerVariants}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={() => {
        if (!isExternallyPaused && !isHovered) {
          setIsHovered(true);
        }
      }}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsFocused(false);
        }
      }}
      onKeyDown={handleKeyDown}
      className="space-y-4 sm:space-y-5"
    >
      {/* Top Group / Category Context & Position Counter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-[0.08em] text-text-muted">
            {activeMeta.contextLabel}
          </span>
        </div>

        <span
          aria-live={isHovered || prefersReducedMotion ? "polite" : "off"}
          className="inline-flex items-center rounded-full border border-border bg-bg-secondary px-3 py-1 font-mono text-xs font-medium text-text-secondary tabular-nums"
        >
          <span className="text-text-primary">{formattedCurrent}</span>
          <span className="mx-1 text-text-muted">/</span>
          <span>{formattedTotal}</span>
        </span>
      </div>

      {/* Main Featured Two-Column Carousel Card */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={() => {
          touchStartRef.current = null;
          setIsTouching(false);
        }}
        className="relative touch-pan-y overflow-hidden rounded-2xl border border-border border-t-border-accent/60 bg-surface [box-shadow:var(--shadow-card-accent-inset)]"
      >
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.article
            key={activeMeta.id}
            custom={direction}
            variants={prefersReducedMotion ? reducedMotionVariants : slideVariants}
            initial={prefersReducedMotion ? "hidden" : "enter"}
            animate={prefersReducedMotion ? "visible" : "center"}
            exit="exit"
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.32,
              ease: MOTION_EASING,
            }}
            aria-label={`${activeMeta.slideAriaLabelPrefix} ${formattedCurrent} of ${formattedTotal}: ${activeMeta.label}`}
            className="grid grid-cols-1 md:grid-cols-12 lg:min-h-[27.5rem]"
          >
            {/* Left/Top Media Column */}
            <div className="flex min-w-0 flex-col justify-center border-b border-border/80 bg-bg-secondary/65 p-4 sm:p-5 md:col-span-5 md:border-r md:border-b-0 lg:col-span-6 lg:p-6">
              {renderMedia(activeItem, helpers)}
            </div>

            {/* Right/Bottom Details Column */}
            <div className="flex min-w-0 flex-col justify-between gap-6 p-5 sm:p-6 md:col-span-7 lg:col-span-6 lg:p-8">
              {renderDetails(activeItem, helpers)}
            </div>
          </motion.article>
        </AnimatePresence>
      </div>

      {/* Minimal Clickable Pagination Indicators */}
      {total > 1 && (
        <div className="flex items-center justify-center pt-1">
          <div
            role="group"
            aria-label={paginationAriaLabel}
            className="flex items-center gap-1.5"
          >
            {items.map((item, idx) => {
              const meta = getItemMeta(item);
              const isActive = idx === activeIndex;
              const labelPrefix = String(idx + 1).padStart(2, "0");

              return (
                <button
                  key={meta.id}
                  type="button"
                  aria-current={isActive ? "true" : undefined}
                  aria-label={`View ${meta.slideAriaLabelPrefix.toLowerCase()} ${labelPrefix}: ${meta.label}`}
                  title={meta.label}
                  onClick={() => goToIndex(idx)}
                  className="group/dot inline-flex h-8 cursor-pointer items-center rounded-md px-1 focus-ring"
                >
                  <span
                    className={cn(
                      "block h-2 rounded-full transition-[width,background-color] duration-200 motion-reduce:transition-none",
                      isActive
                        ? "w-8 bg-accent"
                        : "w-2 bg-border-accent/55 group-hover/dot:w-3.5 group-hover/dot:bg-accent-secondary/75",
                    )}
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </motion.div>
  );
}
