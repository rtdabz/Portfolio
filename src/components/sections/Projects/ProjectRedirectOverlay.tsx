"use client";

import { useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { MOTION_EASING } from "@/lib/animations";

const emptySubscribe = () => () => {};

interface ProjectRedirectOverlayProps {
  isOpen: boolean;
  title: string;
  targetUrl: string | null;
  onCancel: () => void;
}

const REDIRECT_DURATION_MS = 1150;
const REDUCED_MOTION_REDIRECT_MS = 400;

function getDisplayHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./i, "");
  } catch {
    return url;
  }
}

function SchedulingBrandEmblem() {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-6 w-6 shrink-0"
      aria-hidden="true"
    >
      <rect
        x="4"
        y="5.5"
        width="24"
        height="21"
        rx="5"
        stroke="var(--color-border)"
        strokeWidth="1.5"
      />
      <line
        x1="4"
        y1="12"
        x2="28"
        y2="12"
        stroke="var(--color-border)"
        strokeWidth="1.5"
      />
      <rect
        x="8.5"
        y="15.5"
        width="6.5"
        height="3.5"
        rx="1.5"
        fill="var(--color-accent-secondary)"
        fillOpacity="0.65"
      />
      <rect
        x="17"
        y="15.5"
        width="6.5"
        height="3.5"
        rx="1.5"
        fill="var(--color-accent)"
      />
      <rect
        x="8.5"
        y="21"
        width="10"
        height="2.5"
        rx="1.25"
        fill="var(--color-border)"
      />
    </svg>
  );
}

export function ProjectRedirectOverlay({
  isOpen,
  title,
  targetUrl,
  onCancel,
}: ProjectRedirectOverlayProps) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const prefersReducedMotion = useReducedMotionPreference();

  useEffect(() => {
    if (!isOpen || !targetUrl) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const durationMs = prefersReducedMotion
      ? REDUCED_MOTION_REDIRECT_MS
      : REDIRECT_DURATION_MS;

    const redirectTimer = window.setTimeout(() => {
      window.location.assign(targetUrl);
    }, durationMs);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        window.clearTimeout(redirectTimer);
        onCancel();
      }
    };

    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        onCancel();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pageshow", handlePageShow);

    return () => {
      window.clearTimeout(redirectTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pageshow", handlePageShow);
    };
  }, [isOpen, onCancel, prefersReducedMotion, targetUrl]);

  if (!isClient) {
    return null;
  }

  const displayHost = targetUrl ? getDisplayHost(targetUrl) : "";

  return createPortal(
    <AnimatePresence>
      {isOpen && targetUrl && (
        <motion.div
          key="project-redirect-overlay"
          role="dialog"
          aria-modal="true"
          aria-live="polite"
          aria-label={`Redirecting to ${title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0.01 : 0.22,
            ease: MOTION_EASING,
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-bg/98 px-6"
        >
          {/* Restrained ambient backdrop glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 52% 42% at 50% 48%, color-mix(in srgb, var(--color-accent) 11%, transparent), transparent 72%)",
            }}
          />

          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 8, scale: 0.985 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 4, scale: 0.99 }
            }
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.26,
              ease: MOTION_EASING,
            }}
            className="relative flex w-full max-w-sm flex-col items-center text-center"
          >
            {/* Brand Emblem */}
            <div className="mb-5 flex h-13 w-13 items-center justify-center rounded-2xl border border-border-accent/60 bg-surface [box-shadow:var(--shadow-floating)]">
              <SchedulingBrandEmblem />
            </div>

            {/* Project Title & Domain */}
            <h2 className="text-lg font-semibold tracking-[-0.02em] text-text-primary sm:text-xl">
              {title}
            </h2>
            {displayHost && (
              <p className="mt-1 font-mono text-xs tracking-[0.04em] text-text-muted">
                {displayHost}
              </p>
            )}

            {/* Concise Status Message with Minimal Loading Indicator */}
            <div className="mt-6 flex items-center gap-2.5 text-sm text-text-secondary">
              <span
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0 animate-spin rounded-full border-2 border-border-accent/40 border-t-accent-secondary motion-reduce:animate-none"
              />
              <span>Redirecting to {title}...</span>
            </div>

            {/* Subtle SaaS Progress Track */}
            <div
              aria-hidden="true"
              className="mt-4 h-1 w-56 overflow-hidden rounded-full border border-border/70 bg-surface sm:w-64"
            >
              <motion.div
                initial={{ scaleX: prefersReducedMotion ? 1 : 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: prefersReducedMotion ? 0.01 : REDIRECT_DURATION_MS / 1000,
                  ease: MOTION_EASING,
                }}
                style={{ transformOrigin: "left center" }}
                className="h-full w-full rounded-full bg-gradient-to-r from-accent to-accent-secondary"
              />
            </div>

            {/* Quiet Keyboard / Manual Cancel */}
            <button
              type="button"
              onClick={onCancel}
              className="mt-6 cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium text-text-muted transition-colors duration-150 hover:text-text-secondary focus-ring"
            >
              Cancel
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
