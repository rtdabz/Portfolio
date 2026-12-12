"use client";

import { useCallback, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { motion } from "motion/react";
import { Expand, Images } from "lucide-react";
import { getProjectImages } from "@/data/projects";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { MOTION_EASING } from "@/lib/animations";
import type { ProjectItem, ProjectVisualTheme } from "@/types/portfolio";

const ProjectImageGallery = dynamic(
  () => import("./ProjectImageGallery").then((module) => module.ProjectImageGallery),
);

interface ProjectVisualProps {
  project: ProjectItem;
  index: number;
  isHovered: boolean;
  imageSizes?: string;
  onGalleryOpenChange?: (isOpen: boolean) => void;
}

function SchedulingComposition() {
  return (
    <svg
      viewBox="0 0 360 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
    >
      {/* Subtle coordinate schedule grid */}
      <line x1="48" y1="36" x2="312" y2="36" stroke="var(--color-border)" strokeWidth="1" />
      <line x1="48" y1="80" x2="312" y2="80" stroke="var(--color-border)" strokeWidth="1" />
      <line x1="48" y1="124" x2="312" y2="124" stroke="var(--color-border)" strokeWidth="1" />
      <line x1="48" y1="164" x2="312" y2="164" stroke="var(--color-border)" strokeWidth="1" />
      <line x1="114" y1="24" x2="114" y2="176" stroke="var(--color-border)" strokeWidth="1" strokeDasharray="3 4" />
      <line x1="186" y1="24" x2="186" y2="176" stroke="var(--color-border)" strokeWidth="1" strokeDasharray="3 4" />
      <line x1="258" y1="24" x2="258" y2="176" stroke="var(--color-border)" strokeWidth="1" strokeDasharray="3 4" />

      {/* Neutral schedule blocks */}
      <rect x="56" y="46" width="52" height="24" rx="5" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1.25" />
      <rect x="194" y="46" width="58" height="24" rx="5" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1.25" />
      <rect x="122" y="134" width="60" height="22" rx="5" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1.25" />

      {/* Overlapping conflict detection highlight */}
      <rect x="92" y="88" width="70" height="24" rx="5" fill="var(--color-surface-elevated)" stroke="var(--color-border)" strokeWidth="1.25" />
      <rect
        x="140"
        y="94"
        width="68"
        height="24"
        rx="5"
        fill="var(--color-accent)"
        fillOpacity="0.16"
        stroke="var(--color-accent)"
        strokeWidth="1.5"
      />
      <circle cx="150" cy="106" r="3" fill="var(--color-accent-secondary)" />

      {/* Recommendation guide curve to open slot */}
      <path
        d="M208 106 C 234 106, 232 145, 256 145"
        stroke="var(--color-accent-secondary)"
        strokeOpacity="0.7"
        strokeWidth="1.5"
        strokeDasharray="4 3"
        strokeLinecap="round"
      />
      <rect
        x="258"
        y="133"
        width="50"
        height="24"
        rx="5"
        fill="var(--color-surface-elevated)"
        stroke="var(--color-accent-secondary)"
        strokeOpacity="0.65"
        strokeWidth="1.25"
      />
      <circle cx="268" cy="145" r="2.5" fill="var(--color-accent)" />
    </svg>
  );
}

function DesktopLedgerComposition() {
  return (
    <svg
      viewBox="0 0 360 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
    >
      {/* Layered modular desktop inventory planes */}
      <rect x="52" y="34" width="256" height="132" rx="10" fill="var(--color-bg-secondary)" stroke="var(--color-border)" strokeWidth="1.25" />

      {/* Left ledger column */}
      <rect x="68" y="50" width="128" height="100" rx="7" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1" />
      <rect x="82" y="66" width="52" height="6" rx="3" fill="var(--color-border)" />
      <rect x="82" y="84" width="98" height="12" rx="4" fill="var(--color-surface-elevated)" />
      <rect x="82" y="104" width="98" height="12" rx="4" fill="var(--color-surface-elevated)" />
      <rect x="82" y="124" width="76" height="12" rx="4" fill="var(--color-surface-elevated)" />

      {/* Right offline-sync & checkout unit */}
      <rect x="208" y="50" width="84" height="46" rx="7" fill="var(--color-surface-elevated)" stroke="var(--color-accent)" strokeOpacity="0.45" strokeWidth="1.25" />
      <circle cx="224" cy="67" r="3.5" fill="var(--color-accent)" />
      <rect x="234" y="64" width="42" height="6" rx="3" fill="var(--color-accent-secondary)" fillOpacity="0.45" />
      <rect x="220" y="79" width="56" height="5" rx="2.5" fill="var(--color-border)" />

      {/* Bottom local storage block */}
      <rect x="208" y="104" width="84" height="46" rx="7" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1" />
      <rect x="220" y="118" width="38" height="6" rx="3" fill="var(--color-border)" />
      <rect x="220" y="131" width="58" height="6" rx="3" fill="var(--color-accent)" fillOpacity="0.35" />
    </svg>
  );
}

function RecordsSystemComposition() {
  return (
    <svg
      viewBox="0 0 360 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
    >
      {/* Structural spine & hierarchy */}
      <line x1="88" y1="36" x2="88" y2="164" stroke="var(--color-border)" strokeWidth="1.5" />
      <circle cx="88" cy="54" r="5" fill="var(--color-bg)" stroke="var(--color-accent)" strokeWidth="2" />
      <circle cx="88" cy="100" r="4" fill="var(--color-surface-elevated)" stroke="var(--color-accent-secondary)" strokeWidth="1.5" />
      <circle cx="88" cy="146" r="4" fill="var(--color-surface-elevated)" stroke="var(--color-border)" strokeWidth="1.5" />

      {/* Branch connectors */}
      <line x1="93" y1="54" x2="128" y2="54" stroke="var(--color-accent)" strokeOpacity="0.6" strokeWidth="1.5" />
      <line x1="92" y1="100" x2="128" y2="100" stroke="var(--color-border)" strokeWidth="1.25" />
      <line x1="92" y1="146" x2="128" y2="146" stroke="var(--color-border)" strokeWidth="1.25" />

      {/* Structured directory tiers */}
      <rect x="128" y="40" width="168" height="28" rx="6" fill="var(--color-surface-elevated)" stroke="var(--color-accent)" strokeOpacity="0.45" strokeWidth="1.25" />
      <rect x="142" y="51" width="76" height="6" rx="3" fill="var(--color-accent-secondary)" fillOpacity="0.65" />
      <rect x="248" y="51" width="32" height="6" rx="3" fill="var(--color-border)" />

      <rect x="128" y="86" width="168" height="28" rx="6" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1" />
      <rect x="142" y="97" width="92" height="6" rx="3" fill="var(--color-border)" />
      <rect x="256" y="97" width="24" height="6" rx="3" fill="var(--color-border)" />

      <rect x="128" y="132" width="168" height="28" rx="6" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1" />
      <rect x="142" y="143" width="64" height="6" rx="3" fill="var(--color-border)" />
      <rect x="236" y="143" width="44" height="6" rx="3" fill="var(--color-border)" />
    </svg>
  );
}

function VoiceAiComposition() {
  return (
    <svg
      viewBox="0 0 360 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
    >
      {/* Concentric acoustic rings */}
      <circle cx="180" cy="100" r="68" stroke="var(--color-border)" strokeWidth="1" strokeDasharray="3 4" />
      <circle cx="180" cy="100" r="46" stroke="var(--color-accent)" strokeOpacity="0.35" strokeWidth="1.25" />
      <circle cx="180" cy="100" r="28" fill="var(--color-surface)" stroke="var(--color-accent-secondary)" strokeOpacity="0.55" strokeWidth="1.25" />

      {/* Symmetric voice waveform cadence */}
      <rect x="124" y="92" width="4" height="16" rx="2" fill="var(--color-border)" />
      <rect x="136" y="82" width="4" height="36" rx="2" fill="var(--color-border)" />
      <rect x="148" y="72" width="4" height="56" rx="2" fill="var(--color-accent)" fillOpacity="0.55" />

      <rect x="166" y="88" width="4" height="24" rx="2" fill="var(--color-accent-secondary)" />
      <rect x="178" y="80" width="4" height="40" rx="2" fill="var(--color-accent)" />
      <rect x="190" y="88" width="4" height="24" rx="2" fill="var(--color-accent-secondary)" />

      <rect x="208" y="72" width="4" height="56" rx="2" fill="var(--color-accent)" fillOpacity="0.55" />
      <rect x="220" y="82" width="4" height="36" rx="2" fill="var(--color-border)" />
      <rect x="232" y="92" width="4" height="16" rx="2" fill="var(--color-border)" />
    </svg>
  );
}

function TaskKanbanComposition() {
  return (
    <svg
      viewBox="0 0 360 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
    >
      {/* Kanban / planner outer surface */}
      <rect
        x="48"
        y="30"
        width="264"
        height="140"
        rx="10"
        fill="var(--color-bg-secondary)"
        stroke="var(--color-border)"
        strokeWidth="1.25"
      />

      {/* Three workflow columns (Courses / Kanban / Deadlines) */}
      <rect x="64" y="46" width="72" height="108" rx="7" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1" />
      <rect x="74" y="58" width="32" height="5" rx="2.5" fill="var(--color-border)" />
      <rect x="74" y="72" width="52" height="20" rx="4" fill="var(--color-surface-elevated)" />
      <rect x="74" y="98" width="52" height="20" rx="4" fill="var(--color-surface-elevated)" />
      <rect x="74" y="124" width="38" height="16" rx="4" fill="var(--color-surface-elevated)" />

      <rect
        x="144"
        y="46"
        width="72"
        height="108"
        rx="7"
        fill="var(--color-surface)"
        stroke="var(--color-accent)"
        strokeOpacity="0.45"
        strokeWidth="1.15"
      />
      <rect x="154" y="58" width="36" height="5" rx="2.5" fill="var(--color-accent-secondary)" fillOpacity="0.65" />
      <rect
        x="154"
        y="72"
        width="52"
        height="24"
        rx="4"
        fill="var(--color-accent)"
        fillOpacity="0.16"
        stroke="var(--color-accent)"
        strokeWidth="1.25"
      />
      <circle cx="163" cy="84" r="2.5" fill="var(--color-accent-secondary)" />
      <rect x="154" y="102" width="52" height="20" rx="4" fill="var(--color-surface-elevated)" />

      <rect x="224" y="46" width="72" height="108" rx="7" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1" />
      <rect x="234" y="58" width="30" height="5" rx="2.5" fill="var(--color-border)" />
      <rect x="234" y="72" width="52" height="18" rx="4" fill="var(--color-surface-elevated)" />
      <rect x="234" y="96" width="52" height="18" rx="4" fill="var(--color-surface-elevated)" />
      <circle cx="282" cy="134" r="4" fill="var(--color-accent)" fillOpacity="0.45" />
    </svg>
  );
}

function RetailPosComposition() {
  return (
    <svg
      viewBox="0 0 360 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
    >
      {/* Terminal frame */}
      <rect
        x="48"
        y="32"
        width="264"
        height="136"
        rx="10"
        fill="var(--color-bg-secondary)"
        stroke="var(--color-border)"
        strokeWidth="1.25"
      />

      {/* Left product / barcode grid */}
      <rect x="64" y="48" width="140" height="18" rx="5" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1" />
      <circle cx="75" cy="57" r="2.5" fill="var(--color-accent-secondary)" />
      <rect x="84" y="54.5" width="64" height="5" rx="2.5" fill="var(--color-border)" />

      <rect x="64" y="74" width="66" height="36" rx="6" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1" />
      <rect x="138" y="74" width="66" height="36" rx="6" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1" />
      <rect x="64" y="116" width="66" height="36" rx="6" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1" />
      <rect x="138" y="116" width="66" height="36" rx="6" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1" />

      {/* Right checkout receipt & analytics panel */}
      <rect
        x="216"
        y="48"
        width="80"
        height="104"
        rx="7"
        fill="var(--color-surface-elevated)"
        stroke="var(--color-accent)"
        strokeOpacity="0.45"
        strokeWidth="1.25"
      />
      <rect x="228" y="62" width="42" height="5" rx="2.5" fill="var(--color-border)" />
      <rect x="228" y="76" width="56" height="6" rx="3" fill="var(--color-surface)" />
      <rect x="228" y="88" width="48" height="6" rx="3" fill="var(--color-surface)" />
      <rect x="228" y="100" width="56" height="6" rx="3" fill="var(--color-surface)" />
      <line x1="228" y1="116" x2="284" y2="116" stroke="var(--color-border)" strokeWidth="1" strokeDasharray="3 3" />
      <rect
        x="228"
        y="125"
        width="56"
        height="15"
        rx="4"
        fill="var(--color-accent)"
        fillOpacity="0.22"
        stroke="var(--color-accent)"
        strokeWidth="1.15"
      />
    </svg>
  );
}

function FacilityAccessComposition() {
  return (
    <svg
      viewBox="0 0 360 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
    >
      {/* Campus room & lab availability board */}
      <rect
        x="48"
        y="30"
        width="264"
        height="140"
        rx="10"
        fill="var(--color-bg-secondary)"
        stroke="var(--color-border)"
        strokeWidth="1.25"
      />

      {/* Left classroom / lab slots */}
      <rect x="64" y="46" width="110" height="50" rx="6" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1" />
      <rect x="76" y="58" width="46" height="5" rx="2.5" fill="var(--color-border)" />
      <rect x="76" y="72" width="76" height="10" rx="3" fill="var(--color-surface-elevated)" />

      <rect
        x="186"
        y="46"
        width="110"
        height="50"
        rx="6"
        fill="var(--color-surface-elevated)"
        stroke="var(--color-accent)"
        strokeOpacity="0.5"
        strokeWidth="1.25"
      />
      <circle cx="200" cy="61" r="3" fill="var(--color-accent-secondary)" />
      <rect x="210" y="58.5" width="44" height="5" rx="2.5" fill="var(--color-accent-secondary)" fillOpacity="0.65" />
      <rect x="198" y="72" width="84" height="10" rx="3" fill="var(--color-accent)" fillOpacity="0.18" />

      {/* Bottom usage & reservation log timeline */}
      <rect x="64" y="106" width="232" height="48" rx="6" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1" />
      <rect x="78" y="118" width="64" height="5" rx="2.5" fill="var(--color-border)" />
      <rect x="78" y="132" width="144" height="8" rx="4" fill="var(--color-surface-elevated)" />
      <rect x="234" y="130" width="48" height="12" rx="4" fill="var(--color-accent)" fillOpacity="0.22" stroke="var(--color-accent)" strokeWidth="1" />
    </svg>
  );
}

function BankingConsoleComposition() {
  return (
    <svg
      viewBox="0 0 360 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
    >
      {/* Java console window */}
      <rect
        x="52"
        y="32"
        width="256"
        height="136"
        rx="10"
        fill="var(--color-bg-secondary)"
        stroke="var(--color-border)"
        strokeWidth="1.25"
      />

      {/* Console menu header */}
      <line x1="52" y1="54" x2="308" y2="54" stroke="var(--color-border)" strokeWidth="1" />
      <circle cx="68" cy="43" r="3" fill="var(--color-border)" />
      <circle cx="79" cy="43" r="3" fill="var(--color-border)" />
      <circle cx="90" cy="43" r="3" fill="var(--color-accent-secondary)" fillOpacity="0.65" />

      {/* Left CLI option lines */}
      <rect x="68" y="68" width="96" height="7" rx="3.5" fill="var(--color-accent-secondary)" fillOpacity="0.55" />
      <rect x="68" y="84" width="118" height="6" rx="3" fill="var(--color-border)" />
      <rect x="68" y="99" width="104" height="6" rx="3" fill="var(--color-border)" />
      <rect x="68" y="114" width="112" height="6" rx="3" fill="var(--color-border)" />
      <rect x="68" y="132" width="72" height="14" rx="4" fill="var(--color-surface-elevated)" stroke="var(--color-border)" strokeWidth="1" />

      {/* Right account & transfer node */}
      <rect
        x="206"
        y="68"
        width="86"
        height="34"
        rx="6"
        fill="var(--color-surface-elevated)"
        stroke="var(--color-accent)"
        strokeOpacity="0.45"
        strokeWidth="1.25"
      />
      <rect x="218" y="79" width="38" height="5" rx="2.5" fill="var(--color-accent-secondary)" fillOpacity="0.6" />
      <rect x="218" y="89" width="56" height="5" rx="2.5" fill="var(--color-border)" />

      <path
        d="M249 102 V116"
        stroke="var(--color-accent-secondary)"
        strokeOpacity="0.7"
        strokeWidth="1.5"
        strokeDasharray="3 3"
      />

      <rect x="206" y="116" width="86" height="34" rx="6" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1" />
      <rect x="218" y="127" width="44" height="5" rx="2.5" fill="var(--color-border)" />
      <rect x="218" y="137" width="52" height="5" rx="2.5" fill="var(--color-accent)" fillOpacity="0.35" />
    </svg>
  );
}

function AbstractThemeArtwork({ theme }: { theme: ProjectVisualTheme }) {
  switch (theme) {
    case "scheduling":
      return <SchedulingComposition />;
    case "desktop-ledger":
      return <DesktopLedgerComposition />;
    case "records-system":
      return <RecordsSystemComposition />;
    case "voice-ai":
      return <VoiceAiComposition />;
    case "task-kanban":
      return <TaskKanbanComposition />;
    case "retail-pos":
      return <RetailPosComposition />;
    case "facility-access":
      return <FacilityAccessComposition />;
    case "banking-console":
      return <BankingConsoleComposition />;
  }
}

function StageBackdrop({ featured }: { featured?: boolean }) {
  return (
    <>
      {/* Subtle architectural dot coordinate matrix matching portfolio aesthetic */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(color-mix(in srgb, var(--color-accent-secondary) 13%, transparent) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
          maskImage:
            "radial-gradient(ellipse 80% 78% at 50% 50%, #000 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 78% at 50% 50%, #000 35%, transparent 100%)",
        }}
      />

      {/* Subtle atmospheric backdrop matching project domain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: featured
            ? "radial-gradient(ellipse 74% 68% at 50% 48%, color-mix(in srgb, var(--color-accent) 12%, transparent), transparent 72%)"
            : "radial-gradient(ellipse 70% 65% at 50% 48%, color-mix(in srgb, var(--color-accent) 8%, transparent), transparent 72%)",
        }}
      />
    </>
  );
}

export function ProjectVisual({
  project,
  index,
  isHovered,
  imageSizes = "(min-width: 768px) 48vw, 100vw",
  onGalleryOpenChange,
}: ProjectVisualProps) {
  const prefersReducedMotion = useReducedMotionPreference();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [isFocused, setIsFocused] = useState(false);
  const [galleryState, setGalleryState] = useState({
    isOpen: false,
    hasOpened: false,
    index: 0,
    direction: 0,
  });

  const isEngaged = isHovered || isFocused;

  const formattedIndex = String(index + 1).padStart(2, "0");
  const projectImages = getProjectImages(project);
  const coverImage = projectImages[0] ?? null;
  const hasMultipleImages = projectImages.length > 1;
  const isContainedImage = coverImage?.fit === "contain";

  const handleOpenGallery = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    if (projectImages.length === 0) {
      return;
    }
    setGalleryState({ isOpen: true, hasOpened: true, index: 0, direction: 0 });
    onGalleryOpenChange?.(true);
  };

  const handleNavigateGallery = useCallback(
    (nextIndex: number, nextDirection: number) => {
      setGalleryState((previous) => ({
        ...previous,
        index: nextIndex,
        direction: nextDirection,
      }));
    },
    [],
  );

  const handleCloseGallery = useCallback(() => {
    setGalleryState((previous) => ({ ...previous, isOpen: false }));
    onGalleryOpenChange?.(false);
  }, [onGalleryOpenChange]);

  return (
    <>
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-border bg-bg">
        {(!coverImage || isContainedImage) && (
          <StageBackdrop featured={project.featured} />
        )}

        {coverImage ? (
          <button
            ref={triggerRef}
            type="button"
            onClick={handleOpenGallery}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            aria-label={
              hasMultipleImages
                ? `Open ${project.title} image gallery (${projectImages.length} photos)`
                : `Expand ${project.title} screenshot preview`
            }
            className="group/visual relative z-20 block h-full w-full cursor-pointer overflow-hidden rounded-xl text-left focus-ring"
          >
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { scale: 1.025 }}
              animate={
                prefersReducedMotion
                  ? undefined
                  : isEngaged
                    ? { scale: 1.025 }
                    : { scale: 1 }
              }
              transition={{ duration: 0.35, ease: MOTION_EASING }}
              className={
                isContainedImage
                  ? "relative flex h-full w-full items-center justify-center p-2.5 sm:p-3"
                  : "relative h-full w-full"
              }
            >
              {isContainedImage ? (
                <Image
                  src={coverImage.src}
                  alt={coverImage.alt}
                  width={coverImage.width ?? 1018}
                  height={coverImage.height ?? 521}
                  sizes={imageSizes}
                  className="h-auto max-h-full w-full rounded-lg border border-border/80 object-contain shadow-sm"
                />
              ) : (
                <Image
                  src={coverImage.src}
                  alt={coverImage.alt}
                  fill
                  sizes={imageSizes}
                  className="object-cover"
                />
              )}
            </motion.div>

            {/* Subtle edge scrim on hover/focus for clear control contrast */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-bg/45 via-transparent to-bg/45 opacity-0 transition-opacity duration-200 group-hover/visual:opacity-100 group-focus-visible/visual:opacity-100 motion-reduce:transition-none"
            />

            {/* Visible expand pill across touch, pointer hover, and keyboard focus */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2.5 right-2.5 z-10 inline-flex items-center gap-1.5 rounded-full border border-border-accent/65 bg-bg-secondary/92 px-2.5 py-1 text-[0.6875rem] font-medium text-text-primary opacity-90 shadow-sm backdrop-blur-md transition-[opacity,transform,border-color,background-color] duration-200 group-hover/visual:scale-[1.03] group-hover/visual:border-accent/80 group-hover/visual:bg-bg-secondary/98 group-hover/visual:opacity-100 group-focus-visible/visual:scale-[1.03] group-focus-visible/visual:border-accent/80 group-focus-visible/visual:opacity-100 motion-reduce:transition-none motion-reduce:group-hover/visual:scale-100 motion-reduce:group-focus-visible/visual:scale-100"
            >
              <Expand className="h-3 w-3 shrink-0 text-accent-secondary" />
              <span>Preview</span>
            </span>

            {/* Multi-screenshot count indicator (hidden when only 1 image exists) */}
            {hasMultipleImages && (
              <span className="pointer-events-none absolute right-2.5 bottom-2.5 z-10 inline-flex items-center gap-1.5 rounded-full border border-border-accent/70 bg-bg-secondary/92 px-2.5 py-1 text-[0.6875rem] font-medium text-text-primary shadow-sm backdrop-blur-md">
                <Images
                  className="h-3.5 w-3.5 shrink-0 text-accent-secondary"
                  aria-hidden="true"
                />
                <span className="tabular-nums">{projectImages.length} Photos</span>
              </span>
            )}
          </button>
        ) : (
          <>
            <motion.div
              aria-hidden="true"
              animate={
                prefersReducedMotion
                  ? undefined
                  : isHovered
                    ? { scale: 1.025, y: -2 }
                    : { scale: 1, y: 0 }
              }
              transition={{ duration: 0.35, ease: MOTION_EASING }}
              className="relative flex h-full w-full items-center justify-center p-4 sm:p-5"
            >
              <AbstractThemeArtwork theme={project.visualTheme} />
            </motion.div>

            {/* Subtle index badge & featured flag */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2"
            >
              <span className="rounded-md border border-border/80 bg-bg-secondary/90 px-2 py-0.5 font-mono text-[0.6875rem] font-medium tracking-[0.06em] text-text-muted tabular-nums">
                {formattedIndex}
              </span>

              {project.featured && (
                <span className="inline-flex items-center gap-1.5 rounded-md border border-border-accent/65 bg-bg-secondary/95 px-2 py-0.5 text-[0.6875rem] font-medium text-accent-secondary">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  <span>Featured</span>
                </span>
              )}
            </div>
          </>
        )}
      </div>

      {galleryState.hasOpened && projectImages.length > 0 && (
        <ProjectImageGallery
          isOpen={galleryState.isOpen}
          title={project.title}
          category={project.category}
          images={projectImages}
          activeIndex={galleryState.index}
          direction={galleryState.direction}
          onNavigate={handleNavigateGallery}
          onClose={handleCloseGallery}
          returnFocusToRef={triggerRef}
        />
      )}
    </>
  );
}
