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
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useInView,
  useIsPresent,
  type HTMLMotionProps,
  type Variants,
} from "motion/react";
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
const PREVIEW_OFFSET_PX = 18;
const DETAILS_OFFSET_PX = 8;
const SWIPE_THRESHOLD_PX = 42;

const crossfadeTransition = { duration: 0.3, ease: MOTION_EASING };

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

const crossfadeVariants: Variants = {
  enter: { opacity: 0 },
  center: {
    opacity: 1,
    transition: crossfadeTransition,
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.2, ease: MOTION_EASING },
  },
};

const previewSlideVariants: Variants = {
  enter: (direction: number) => ({ x: direction * PREVIEW_OFFSET_PX }),
  center: { x: 0 },
  exit: (direction: number) => ({ x: -direction * (PREVIEW_OFFSET_PX * 0.75) }),
};

const detailsSlideVariants: Variants = {
  enter: (direction: number) => ({ x: direction * DETAILS_OFFSET_PX }),
  center: { x: 0 },
  exit: (direction: number) => ({ x: -direction * DETAILS_OFFSET_PX }),
};

function CarouselSlide(props: HTMLMotionProps<"article">) {
  const isPresent = useIsPresent();

  return <motion.article {...props} inert={!isPresent} />;
}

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
  mode?: "autoplay" | "manual";
  renderMedia: (item: T, helpers: SaasCarouselRenderHelpers) => ReactNode;
  renderDetails: (item: T, helpers: SaasCarouselRenderHelpers) => ReactNode;
}

export function SaasCarousel<T>({
  items,
  getItemMeta,
  ariaLabel,
  paginationAriaLabel,
  mode = "autoplay",
  renderMedia,
  renderDetails,
}: SaasCarouselProps<T>) {
  const prefersReducedMotion = useReducedMotionPreference();
  const isPageVisible = usePageVisible();
  const containerRef = useRef<HTMLDivElement>(null);
  const slideContentRef = useRef<HTMLDivElement>(null);
  const previousButtonRef = useRef<HTMLButtonElement>(null);
  const nextButtonRef = useRef<HTMLButtonElement>(null);
  const playbackButtonRef = useRef<HTMLButtonElement>(null);
  const isInView = useInView(containerRef);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const isManual = mode === "manual";

  const [{ index, direction }, setSlideState] = useState({
    index: 0,
    direction: 1,
  });
  const [resetTick, setResetTick] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isTouching, setIsTouching] = useState(false);
  const [isExternallyPaused, setIsExternallyPaused] = useState(false);
  const [isPlaybackPaused, setIsPlaybackPaused] = useState(false);
  const [slideHeight, setSlideHeight] = useState<number>();

  const total = items.length;
  const activeIndex = wrapCircularIndex(index, total);
  const activeItem = items[activeIndex] ?? null;
  const canAutoplay = !isManual && total > 1 && !prefersReducedMotion;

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
      setResetTick((tick) => tick + 1);
    }
  }, []);

  useEffect(() => {
    const content = slideContentRef.current;
    if (!content || prefersReducedMotion || typeof ResizeObserver === "undefined") {
      return;
    }

    const observer = new ResizeObserver(([entry]) => {
      setSlideHeight(entry.contentRect.height);
    });
    observer.observe(content);
    return () => observer.disconnect();
  }, [prefersReducedMotion, total]);

  useEffect(() => {
    if (
      !canAutoplay ||
      isPlaybackPaused ||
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
    canAutoplay,
    isPlaybackPaused,
    isPageVisible,
    isInView,
    resetTick,
    total,
  ]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (
      total <= 1 ||
      isExternallyPaused ||
      (event.key !== "ArrowLeft" && event.key !== "ArrowRight")
    ) {
      return;
    }

    event.preventDefault();
    const step = event.key === "ArrowLeft" ? -1 : 1;
    if (isManual && event.target instanceof Element && event.target.closest("article")) {
      const buttonRef = step === -1 ? previousButtonRef : nextButtonRef;
      buttonRef.current?.focus({ preventScroll: true });
    }
    stepSlide(step);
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
  const activeMedia = renderMedia(activeItem, helpers);
  const slideLabel = activeMeta.slideAriaLabelPrefix.toLowerCase();
  const navigationButtonClass =
    "inline-flex size-9 cursor-pointer items-center justify-center rounded-md border border-border bg-bg-secondary text-text-secondary transition-[color,background-color,border-color,transform] duration-150 hover:border-border-accent hover:bg-surface-elevated hover:text-text-primary active:scale-95 motion-reduce:active:scale-100 focus-ring";

  return (
    <motion.div
      ref={containerRef}
      initial={prefersReducedMotion ? false : "hidden"}
      animate={prefersReducedMotion ? "visible" : undefined}
      whileInView={prefersReducedMotion ? undefined : "visible"}
      viewport={VIEWPORT_CONFIG}
      variants={containerVariants}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onFocus={(event) => setIsFocused(!playbackButtonRef.current?.contains(event.target))}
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

        <div className="flex items-center gap-2">
          {canAutoplay && (
            <button
              ref={playbackButtonRef}
              type="button"
              aria-label={isPlaybackPaused ? "Play milestone rotation" : "Pause milestone rotation"}
              title={isPlaybackPaused ? "Play milestone rotation" : "Pause milestone rotation"}
              onClick={() => setIsPlaybackPaused((paused) => !paused)}
              className={navigationButtonClass}
            >
              {isPlaybackPaused ? (
                <Play className="size-3.5" aria-hidden="true" />
              ) : (
                <Pause className="size-3.5" aria-hidden="true" />
              )}
            </button>
          )}
          <span
            aria-live={!canAutoplay || isPlaybackPaused || isFocused || isHovered ? "polite" : "off"}
            aria-atomic="true"
            className="inline-flex items-center rounded-full border border-border bg-bg-secondary px-3 py-1 font-mono text-xs font-medium text-text-secondary tabular-nums"
          >
            <span className="sr-only">{activeMeta.label}, </span>
            <span className="text-text-primary">{formattedCurrent}</span>
            <span className="mx-1 text-text-muted">/</span>
            <span>{formattedTotal}</span>
          </span>
        </div>
      </div>

      {/* Main Featured Two-Column Carousel Card */}
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={() => {
          touchStartRef.current = null;
          setIsTouching(false);
        }}
        className="relative touch-pan-y overflow-hidden rounded-2xl border border-border border-t-border-accent/60 bg-surface [box-shadow:var(--shadow-card-accent-inset)]"
      >
        <motion.div
          initial={false}
          animate={{ height: prefersReducedMotion ? "auto" : (slideHeight ?? "auto") }}
          transition={prefersReducedMotion ? { duration: 0 } : crossfadeTransition}
        >
          <div ref={slideContentRef} className="relative">
            <AnimatePresence
              initial={false}
              custom={direction}
              mode="popLayout"
            >
              <CarouselSlide
                key={activeMeta.id}
                custom={direction}
                variants={
                  prefersReducedMotion ? reducedMotionVariants : isManual ? crossfadeVariants : slideVariants
                }
                initial={prefersReducedMotion ? "hidden" : "enter"}
                animate={prefersReducedMotion ? "visible" : "center"}
                exit="exit"
                transition={crossfadeTransition}
                aria-label={`${activeMeta.slideAriaLabelPrefix} ${formattedCurrent} of ${formattedTotal}: ${activeMeta.label}`}
                className="grid grid-cols-1 md:grid-cols-12 lg:min-h-[27.5rem]"
              >
                {/* Left/Top Media Column */}
                <div className="flex min-w-0 flex-col justify-center border-b border-border/80 bg-bg-secondary/65 p-4 sm:p-5 md:col-span-5 md:border-r md:border-b-0 lg:col-span-6 lg:p-6">
                  {isManual ? (
                    <motion.div
                      custom={direction}
                      variants={prefersReducedMotion ? undefined : previewSlideVariants}
                      transition={crossfadeTransition}
                    >
                      {activeMedia}
                    </motion.div>
                  ) : activeMedia}
                </div>

                {/* Right/Bottom Details Column */}
                <div className="flex min-w-0 flex-col justify-between gap-6 p-5 sm:p-6 md:col-span-7 lg:col-span-6 lg:p-8">
                  {isManual ? (
                    <motion.div
                      custom={direction}
                      variants={prefersReducedMotion ? undefined : detailsSlideVariants}
                      transition={crossfadeTransition}
                      className="flex h-full flex-col justify-between gap-6"
                    >
                      {renderDetails(activeItem, helpers)}
                    </motion.div>
                  ) : (
                    renderDetails(activeItem, helpers)
                  )}
                </div>
              </CarouselSlide>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {total > 1 && (
        <div className="flex items-center justify-center gap-3 pt-1">
          {isManual && (
            <button
              ref={previousButtonRef}
              type="button"
              aria-label={`Previous ${slideLabel}`}
              onClick={() => stepSlide(-1)}
              className={navigationButtonClass}
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
          )}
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
                  className="group/dot inline-flex size-8 cursor-pointer items-center justify-center rounded-md focus-ring"
                >
                  <span
                    className={cn(
                      "block h-2 w-6 rounded-full transition-[scale,background-color] duration-200 motion-reduce:transition-none",
                      isActive
                        ? "bg-accent"
                        : "scale-x-[0.33] bg-border-accent/55 group-hover/dot:bg-accent-secondary/75",
                    )}
                  />
                </button>
              );
            })}
          </div>
          {isManual && (
            <button
              ref={nextButtonRef}
              type="button"
              aria-label={`Next ${slideLabel}`}
              onClick={() => stepSlide(1)}
              className={navigationButtonClass}
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          )}
        </div>
      )}
    </motion.div>
  );
}
