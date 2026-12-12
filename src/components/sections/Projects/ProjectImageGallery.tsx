"use client";

import {
  useCallback,
  useEffect,
  useEffectEvent,
  useRef,
  useSyncExternalStore,
  type RefObject,
  type TouchEvent,
} from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, useIsPresent, type HTMLMotionProps, type Variants } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { MOTION_EASING } from "@/lib/animations";
import { wrapCircularIndex } from "@/lib/carousel";
import { cn } from "@/lib/cn";
import type { ProjectImageItem } from "@/types/portfolio";

const emptySubscribe = () => () => {};

interface ProjectImageGalleryProps {
  isOpen: boolean;
  title: string;
  category?: string;
  images: readonly ProjectImageItem[];
  activeIndex: number;
  direction: number;
  onNavigate: (nextIndex: number, nextDirection: number) => void;
  onClose: () => void;
  returnFocusToRef?: RefObject<HTMLButtonElement | null>;
}

const SLIDE_OFFSET_PX = 28;
const SWIPE_THRESHOLD_PX = 42;

const imageVariants: Variants = {
  enter: (direction: number) => ({ opacity: 0, x: direction * SLIDE_OFFSET_PX }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({ opacity: 0, x: -direction * SLIDE_OFFSET_PX }),
};

function GalleryFrame(props: HTMLMotionProps<"div">) {
  const isPresent = useIsPresent();

  return <motion.div {...props} inert={!isPresent} />;
}

export function ProjectImageGallery({
  isOpen,
  title,
  category,
  images,
  activeIndex,
  direction,
  onNavigate,
  onClose,
  returnFocusToRef,
}: ProjectImageGalleryProps) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const prefersReducedMotion = useReducedMotionPreference();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const total = images.length;
  const safeIndex = wrapCircularIndex(activeIndex, total);
  const currentImage = images[safeIndex] ?? null;
  const hasMultipleImages = total > 1;

  const handleClose = useCallback(() => {
    onClose();
    window.requestAnimationFrame(() => {
      returnFocusToRef?.current?.focus({ preventScroll: true });
    });
  }, [onClose, returnFocusToRef]);

  const goToPrevious = useCallback(() => {
    if (total <= 1) {
      return;
    }
    onNavigate(wrapCircularIndex(safeIndex - 1, total), -1);
  }, [onNavigate, safeIndex, total]);

  const goToNext = useCallback(() => {
    if (total <= 1) {
      return;
    }
    onNavigate(wrapCircularIndex(safeIndex + 1, total), 1);
  }, [onNavigate, safeIndex, total]);

  const goToIndex = useCallback(
    (targetIndex: number) => {
      const normalized = wrapCircularIndex(targetIndex, total);
      if (normalized === safeIndex) {
        return;
      }
      onNavigate(normalized, normalized > safeIndex ? 1 : -1);
    },
    [onNavigate, safeIndex, total],
  );

  const stepImage = useEffectEvent((key: string) => {
    if (key === "ArrowLeft") {
      goToPrevious();
    } else {
      goToNext();
    }
  });

  const closeFromKeyboard = useEffectEvent(handleClose);

  useEffect(() => {
    if (!isOpen || total === 0) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeFromKeyboard();
        return;
      }

      if (total > 1 && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
        event.preventDefault();
        stepImage(event.key);
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusable.length === 0) {
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;

        if (event.shiftKey && (active === first || !dialogRef.current.contains(active))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (active === last || !dialogRef.current.contains(active))) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, total]);

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    if (!hasMultipleImages || event.touches.length !== 1) {
      touchStartRef.current = null;
      return;
    }
    const touch = event.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (!hasMultipleImages || !touchStartRef.current || event.changedTouches.length === 0) {
      touchStartRef.current = null;
      return;
    }
    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - touchStartRef.current.x;
    const deltaY = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(deltaX) >= SWIPE_THRESHOLD_PX && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
      if (deltaX < 0) {
        goToNext();
      } else {
        goToPrevious();
      }
    }
  };

  if (!isClient) {
    return null;
  }

  return createPortal(
    <AnimatePresence>
      {isOpen && currentImage && (
        <motion.div
          key={`gallery-${title}`}
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${title} image gallery`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0.01 : 0.2,
            ease: MOTION_EASING,
          }}
          className="fixed inset-0 z-[110] flex flex-col bg-[#08080e]/92 text-white backdrop-blur-md"
        >
          {/* Subtle top purple atmospheric sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 65% 36% at 50% 0%, color-mix(in srgb, var(--color-accent) 16%, transparent), transparent 74%)",
            }}
          />

          {/* Top Bar */}
          <header
            onClick={(event) => event.stopPropagation()}
            className="relative z-20 flex shrink-0 items-center justify-between gap-4 border-b border-white/10 bg-black/30 px-4 py-3 sm:px-6 sm:py-3.5"
          >
            <div className="min-w-0 flex items-baseline gap-2.5">
              <h2 className="truncate text-sm font-semibold tracking-[-0.01em] text-white sm:text-base">
                {title}
              </h2>
              {category && (
                <span className="hidden truncate text-xs text-white/60 sm:inline">
                  {category}
                </span>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <span
                aria-live="polite"
                className="inline-flex items-center rounded-full border border-white/15 bg-white/8 px-3 py-1 text-xs font-medium text-white/90 tabular-nums"
              >
                {safeIndex + 1} of {total}
              </span>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={handleClose}
                aria-label="Close image gallery"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors duration-150 hover:border-accent-secondary/80 hover:bg-accent/30 focus-ring"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </header>

          {/* Main Centered Image Stage */}
          <div
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                handleClose();
              }
            }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={() => { touchStartRef.current = null; }}
            className="relative z-10 flex min-h-0 flex-1 touch-pan-y items-center justify-center px-3 py-4 sm:px-16 sm:py-6"
          >
            {hasMultipleImages && (
              <button
                type="button"
                onClick={goToPrevious}
                aria-label="Previous image"
                className="absolute left-2.5 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md transition-[scale,background-color,border-color] duration-150 motion-safe:hover:scale-105 hover:border-accent-secondary/80 hover:bg-accent/35 motion-safe:active:scale-95 focus-ring sm:left-5 sm:h-11 sm:w-11"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
            )}

            <div className="grid h-full min-w-0 w-full max-w-5xl grid-cols-1 grid-rows-1">
              <AnimatePresence initial={false} custom={prefersReducedMotion ? 0 : direction}>
                <GalleryFrame
                  key={`${currentImage.src}-${safeIndex}`}
                  custom={prefersReducedMotion ? 0 : direction}
                  variants={imageVariants}
                  initial={prefersReducedMotion ? false : "enter"}
                  animate="center"
                  exit="exit"
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.26,
                    ease: MOTION_EASING,
                  }}
                  onClick={(event) => {
                    if (event.target === event.currentTarget) {
                      handleClose();
                    }
                  }}
                  className="relative col-start-1 row-start-1 flex min-h-0 min-w-0 items-center justify-center"
                >
                  <Image
                    src={currentImage.src}
                    alt={currentImage.alt}
                    width={currentImage.width ?? 1600}
                    height={currentImage.height ?? 900}
                    sizes="(min-width: 1280px) 1024px, 92vw"
                    loading="eager"
                    draggable={false}
                    onClick={(event) => event.stopPropagation()}
                    className="h-auto max-h-full w-auto max-w-full rounded-xl border border-white/15 object-contain shadow-2xl select-none"
                  />
                </GalleryFrame>
              </AnimatePresence>
            </div>

            {hasMultipleImages && (
              <button
                type="button"
                onClick={goToNext}
                aria-label="Next image"
                className="absolute right-2.5 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md transition-[scale,background-color,border-color] duration-150 motion-safe:hover:scale-105 hover:border-accent-secondary/80 hover:bg-accent/35 motion-safe:active:scale-95 focus-ring sm:right-5 sm:h-11 sm:w-11"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Caption & Messenger-Style Thumbnail Strip */}
          {(currentImage.caption || hasMultipleImages) && (
            <footer
              onClick={(event) => event.stopPropagation()}
              className="relative z-20 flex shrink-0 flex-col items-center gap-2.5 border-t border-white/10 bg-black/35 px-4 py-3 sm:px-6"
            >
              {currentImage.caption && (
                <p className="max-w-2xl text-center text-xs text-white/75 sm:text-sm">
                  {currentImage.caption}
                </p>
              )}

              {hasMultipleImages && (
                <div
                  role="region"
                  aria-label="Gallery thumbnails"
                  className="flex max-w-full items-center gap-2 overflow-x-auto px-1 py-0.5"
                >
                  {images.map((item, idx) => {
                    const isActive = idx === safeIndex;
                    return (
                      <button
                        key={`${item.src}-${idx}`}
                        type="button"
                        onClick={() => goToIndex(idx)}
                        aria-label={`View photo ${idx + 1} of ${total}`}
                        aria-current={isActive ? "true" : undefined}
                        className={cn(
                          "relative h-11 w-16 shrink-0 cursor-pointer overflow-hidden rounded-lg border transition-[border-color,opacity,box-shadow,scale] duration-150 focus-ring sm:h-12 sm:w-20",
                          isActive
                            ? "motion-safe:scale-[1.03] border-accent-secondary opacity-100 ring-2 ring-accent/55"
                            : "border-white/15 opacity-55 hover:opacity-90",
                        )}
                      >
                        <Image
                          src={item.src}
                          alt=""
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </footer>
          )}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
