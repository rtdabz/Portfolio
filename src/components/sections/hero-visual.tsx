"use client";

import type { PointerEvent } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { heroVisualVariants, reducedMotionVariants } from "@/lib/animations";

const SPRING_CONFIG = {
  stiffness: 180,
  damping: 26,
  mass: 0.7,
} as const;

export function HeroVisual() {
  const prefersReducedMotion = useReducedMotionPreference();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, SPRING_CONFIG);
  const smoothY = useSpring(pointerY, SPRING_CONFIG);

  const midLayerX = useTransform(smoothX, [-1, 1], [-5, 5]);
  const midLayerY = useTransform(smoothY, [-1, 1], [-5, 5]);
  const topLayerX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const topLayerY = useTransform(smoothY, [-1, 1], [-10, 10]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.pointerType !== "mouse") {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const normalizedX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const normalizedY = ((event.clientY - rect.top) / rect.height) * 2 - 1;

    pointerX.set(Math.max(-1, Math.min(1, normalizedX)));
    pointerY.set(Math.max(-1, Math.min(1, normalizedY)));
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <motion.div
      aria-hidden="true"
      initial="hidden"
      animate="visible"
      variants={prefersReducedMotion ? reducedMotionVariants : heroVisualVariants}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto aspect-square w-full max-w-[300px] select-none sm:max-w-[340px] md:max-w-none lg:max-w-[440px] xl:max-w-[470px]"
    >
      {/* Subtle ambient violet radial light */}
      <div
        className="pointer-events-none absolute inset-4 rounded-full opacity-90"
        style={{
          background:
            "radial-gradient(circle at 60% 38%, rgba(139, 92, 246, 0.08), transparent 66%)",
        }}
      />

      {/* Masked architectural coordinate frame */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl border border-border/50"
        style={{
          backgroundImage:
            "radial-gradient(rgba(167, 139, 250, 0.18) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
          maskImage:
            "radial-gradient(ellipse 78% 78% at 50% 50%, #000 50%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 78% 78% at 50% 50%, #000 50%, transparent 100%)",
        }}
      />

      {/* Layer 1: Systems & Infrastructure Base Layer */}
      <div className="absolute inset-x-7 top-10 bottom-5 rounded-2xl border border-border bg-bg-secondary p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] md:inset-x-6 lg:inset-x-9 sm:top-11 sm:bottom-6 sm:p-5">
        <div className="flex h-full flex-col justify-between">
          {/* System environment header indicators */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-6 rounded-full bg-border" />
              <span className="h-1.5 w-3 rounded-full bg-surface-elevated" />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-border" />
              <span className="h-1.5 w-1.5 rounded-full bg-accent/75" />
            </div>
          </div>

          {/* Modular server / partition bars */}
          <div className="grid grid-cols-4 gap-2 opacity-80">
            <div className="col-span-2 h-2 rounded-full bg-surface-elevated" />
            <div className="h-2 rounded-full bg-surface-elevated" />
            <div className="h-2 rounded-full bg-accent/25" />
            <div className="h-2 rounded-full bg-surface" />
            <div className="col-span-3 h-2 rounded-full bg-surface-elevated" />
          </div>
        </div>
      </div>

      {/* Layer 2: Connected Software, Systems, Network & UI Architecture Plane */}
      <motion.div
        style={prefersReducedMotion ? undefined : { x: midLayerX, y: midLayerY }}
        className="absolute inset-x-10 top-6 bottom-12 rounded-2xl border border-border bg-surface p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] md:inset-x-9 lg:inset-x-12 sm:top-7 sm:bottom-14 sm:p-6"
      >
        <div className="relative flex h-full flex-col justify-between">
          {/* Application & UI layout header strip */}
          <div className="flex items-center justify-between border-b border-border/80 pb-3">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span className="h-1.5 w-12 rounded-full bg-surface-elevated" />
              <span className="h-1.5 w-6 rounded-full bg-border" />
            </div>
            <div className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-border" />
              <span className="h-1.5 w-1.5 rounded-full bg-accent-secondary/60" />
            </div>
          </div>

          {/* Multi-domain architecture & network topology SVG */}
          <div className="relative my-auto flex items-center justify-center py-2">
            <svg
              viewBox="0 0 240 154"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-auto w-full max-w-[244px]"
            >
              {/* Network routing & proportion guides */}
              <circle
                cx="120"
                cy="77"
                r="56"
                stroke="#27272F"
                strokeWidth="1"
              />
              <circle
                cx="120"
                cy="77"
                r="34"
                stroke="#27272F"
                strokeWidth="1"
                strokeDasharray="3 4"
              />
              <line
                x1="20"
                y1="77"
                x2="220"
                y2="77"
                stroke="#27272F"
                strokeWidth="1"
              />
              <line
                x1="120"
                y1="12"
                x2="120"
                y2="142"
                stroke="#27272F"
                strokeWidth="1"
              />

              {/* Network routing conduits connecting systems, software, and UI */}
              <path
                d="M52 108 C 78 108, 86 77, 120 77 C 154 77, 162 42, 188 42"
                stroke="#8B5CF6"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M52 44 C 82 44, 92 77, 120 77 C 148 77, 158 112, 188 112"
                stroke="#A78BFA"
                strokeOpacity="0.45"
                strokeWidth="1.25"
                strokeDasharray="4 3"
                strokeLinecap="round"
              />

              {/* Top-left module: Software Interface & Application Stack */}
              <rect
                x="32"
                y="30"
                width="36"
                height="26"
                rx="5"
                fill="#1D1D26"
                stroke="#27272F"
                strokeWidth="1.25"
              />
              <rect x="38" y="37" width="14" height="3" rx="1.5" fill="#A78BFA" fillOpacity="0.7" />
              <rect x="38" y="44" width="22" height="3" rx="1.5" fill="#27272F" />
              <rect x="38" y="49" width="16" height="2" rx="1" fill="#27272F" />

              {/* Bottom-left module: System Administration & OS Environment */}
              <rect
                x="32"
                y="96"
                width="36"
                height="26"
                rx="5"
                fill="#1D1D26"
                stroke="#A78BFA"
                strokeOpacity="0.55"
                strokeWidth="1.25"
              />
              <rect x="38" y="103" width="24" height="4" rx="2" fill="#17171F" stroke="#27272F" strokeWidth="1" />
              <circle cx="42" cy="105" r="1" fill="#8B5CF6" />
              <rect x="38" y="111" width="24" height="4" rx="2" fill="#17171F" stroke="#27272F" strokeWidth="1" />
              <circle cx="42" cy="113" r="1" fill="#A78BFA" />

              {/* Center hub: Network Routing & Connectivity Nexus */}
              <circle
                cx="120"
                cy="77"
                r="10"
                fill="#0B0B0F"
                stroke="#8B5CF6"
                strokeWidth="1.75"
              />
              <circle cx="120" cy="77" r="3.5" fill="#A78BFA" />

              {/* Top-right module: Connected Application / Cloud Endpoint */}
              <rect
                x="172"
                y="29"
                width="36"
                height="26"
                rx="5"
                fill="#8B5CF6"
                fillOpacity="0.14"
                stroke="#8B5CF6"
                strokeWidth="1.4"
              />
              <circle cx="182" cy="42" r="3" fill="#A78BFA" />
              <rect x="189" y="39" width="12" height="2.5" rx="1.25" fill="#A78BFA" fillOpacity="0.7" />
              <rect x="189" y="44" width="9" height="2.5" rx="1.25" fill="#8B5CF6" fillOpacity="0.55" />

              {/* Bottom-right node: UI/UX Proportion & Vector Anchor */}
              <rect
                x="176"
                y="99"
                width="28"
                height="26"
                rx="5"
                fill="#1D1D26"
                stroke="#27272F"
                strokeWidth="1.25"
              />
              <path
                d="M182 117 C 186 107, 194 117, 198 107"
                stroke="#A78BFA"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <circle cx="182" cy="117" r="2" fill="#8B5CF6" />
              <circle cx="198" cy="107" r="2" fill="#A78BFA" />
            </svg>
          </div>

          {/* Bottom interface proportion strip */}
          <div className="flex items-center gap-3 pt-2">
            <span className="h-7 w-1 rounded-full bg-accent" />
            <div className="flex flex-1 flex-col gap-1.5">
              <span className="h-2 w-3/4 rounded-full bg-surface-elevated" />
              <span className="h-2 w-1/2 rounded-full bg-bg-secondary" />
            </div>
            <span className="h-5 w-5 rounded-md border border-border bg-bg-secondary" />
          </div>
        </div>
      </motion.div>

      {/* Layer 3: Foreground Design & Modular Grid Plane */}
      <motion.div
        style={prefersReducedMotion ? undefined : { x: topLayerX, y: topLayerY }}
        className="absolute right-3 bottom-9 flex h-20 w-20 items-center justify-center rounded-xl border border-border-accent bg-surface-elevated shadow-[0_12px_28px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(167,139,250,0.16)] sm:right-4 sm:bottom-10 sm:h-24 sm:w-24"
      >
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-11 w-11 sm:h-12 sm:w-12"
        >
          <rect
            x="13"
            y="13"
            width="24"
            height="24"
            rx="5"
            stroke="#27272F"
            strokeWidth="1.5"
          />
          <rect
            x="24"
            y="24"
            width="26"
            height="26"
            rx="6"
            fill="#17171F"
            stroke="#A78BFA"
            strokeWidth="1.5"
          />
          <line x1="29" y1="33" x2="45" y2="33" stroke="#27272F" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="37" cy="40" r="3.5" fill="#8B5CF6" />
        </svg>
      </motion.div>
    </motion.div>
  );
}
