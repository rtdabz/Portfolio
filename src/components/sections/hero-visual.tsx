"use client";

import type { PointerEvent } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { heroVisualVariants, reducedMotionVariants } from "@/lib/animations";
import heroPortrait from "../../../public/images/richie-hero-photo.png";

const SPRING_CONFIG = {
  stiffness: 180,
  damping: 26,
  mass: 0.7,
} as const;

interface HeroVisualProps {
  portraitAlt: string;
}

export function HeroVisual({ portraitAlt }: HeroVisualProps) {
  const prefersReducedMotion = useReducedMotionPreference();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, SPRING_CONFIG);
  const smoothY = useSpring(pointerY, SPRING_CONFIG);

  const midLayerX = useTransform(smoothX, [-1, 1], [-5, 5]);
  const midLayerY = useTransform(smoothY, [-1, 1], [-5, 5]);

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
      initial="hidden"
      animate="visible"
      variants={prefersReducedMotion ? reducedMotionVariants : heroVisualVariants}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto aspect-square w-full max-w-[300px] select-none sm:max-w-[340px] md:max-w-none lg:max-w-[440px] xl:max-w-[470px]"
    >
      {/* Subtle ambient violet radial light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full opacity-90"
        style={{
          background:
            "radial-gradient(circle at 55% 40%, color-mix(in srgb, var(--color-accent) 12%, transparent), transparent 68%)",
        }}
      />

      {/* Masked architectural coordinate frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl border border-border/50"
        style={{
          backgroundImage:
            "radial-gradient(color-mix(in srgb, var(--color-accent-secondary) 20%, transparent) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
          maskImage:
            "radial-gradient(ellipse 78% 78% at 50% 50%, #000 50%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 78% 78% at 50% 50%, #000 50%, transparent 100%)",
        }}
      />

      {/* Layer 1: Secondary surface depth plane */}
      <div
        aria-hidden="true"
        className="absolute inset-x-5 top-7 bottom-3 rounded-2xl border border-border bg-bg-secondary [box-shadow:var(--shadow-card-inset)] sm:inset-x-6 sm:top-8 sm:bottom-4"
      />

      {/* Layer 2: Primary card surface housing the portrait */}
      <motion.div
        style={prefersReducedMotion ? undefined : { x: midLayerX, y: midLayerY }}
        className="absolute inset-x-7 top-4 bottom-6 rounded-2xl border border-border-accent/45 bg-surface p-2 [box-shadow:var(--shadow-hero-card)] sm:inset-x-8 sm:top-5 sm:bottom-7 sm:p-2.5"
      >
        <div className="relative h-full w-full overflow-hidden rounded-xl border border-border/80 bg-[#0D0D12]">
          <Image
            src={heroPortrait}
            alt={portraitAlt}
            fill
            preload
            placeholder="blur"
            sizes="(min-width: 1280px) 410px, (min-width: 1024px) 380px, (min-width: 768px) 36vw, (min-width: 640px) 280px, 245px"
            className="object-cover object-top"
          />

          {/* Subtle dark studio vignette & rim harmonization */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(167,139,250,0.08),transparent_58%)] shadow-[inset_0_0_26px_rgba(11,11,15,0.55)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0b0b0f]/65 via-[#0b0b0f]/20 to-transparent"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
