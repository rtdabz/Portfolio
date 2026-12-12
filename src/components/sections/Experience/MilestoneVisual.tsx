"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { Expand } from "lucide-react";
import { cn } from "@/lib/cn";
import type { JourneyMilestone } from "@/types/portfolio";

const ProjectImageGallery = dynamic(
  () => import("../Projects/ProjectImageGallery").then((module) => module.ProjectImageGallery),
);

interface MilestoneVisualProps {
  milestone: JourneyMilestone;
  formattedPosition: string;
  onSelect?: () => void;
  onGalleryOpenChange?: (isOpen: boolean) => void;
}

function StageBackdrop({ highlighted }: { highlighted?: boolean }) {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(color-mix(in srgb, var(--color-accent-secondary) 13%, transparent) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
          maskImage:
            "radial-gradient(ellipse 82% 78% at 50% 50%, #000 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 82% 78% at 50% 50%, #000 35%, transparent 100%)",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: highlighted
            ? "radial-gradient(ellipse 74% 68% at 50% 48%, color-mix(in srgb, var(--color-accent) 12%, transparent), transparent 72%)"
            : "radial-gradient(ellipse 70% 65% at 50% 48%, color-mix(in srgb, var(--color-accent) 8%, transparent), transparent 72%)",
        }}
      />
    </>
  );
}

function VoiceAiDiagram() {
  return (
    <svg
      viewBox="0 0 360 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
    >
      <circle cx="180" cy="100" r="68" stroke="var(--color-border)" strokeWidth="1" strokeDasharray="3 4" />
      <circle cx="180" cy="100" r="46" stroke="var(--color-accent)" strokeOpacity="0.35" strokeWidth="1.25" />
      <circle cx="180" cy="100" r="28" fill="var(--color-surface)" stroke="var(--color-accent-secondary)" strokeOpacity="0.55" strokeWidth="1.25" />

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

/**
 * Media stage for a Journey milestone slide. Displays real project or
 * experience screenshots (with lightbox preview) or an architectural schematic
 * when no screenshot exists.
 */
export function MilestoneVisual({
  milestone,
  formattedPosition,
  onSelect,
  onGalleryOpenChange,
}: MilestoneVisualProps) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [hasOpenedGallery, setHasOpenedGallery] = useState(false);

  const screenshot = milestone.screenshot ?? null;
  const isContainedImage = screenshot?.fit === "contain";

  const handleOpenGallery = useCallback(() => {
    setHasOpenedGallery(true);
    setIsGalleryOpen(true);
    onGalleryOpenChange?.(true);
  }, [onGalleryOpenChange]);

  const handleCloseGallery = useCallback(() => {
    setIsGalleryOpen(false);
    onGalleryOpenChange?.(false);
  }, [onGalleryOpenChange]);

  const handleNoopNavigate = useCallback(() => {}, []);

  return (
    <>
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-border bg-bg">
        {(!screenshot || isContainedImage) && (
          <StageBackdrop highlighted={milestone.highlighted} />
        )}

        {screenshot ? (
          <button
            ref={triggerRef}
            type="button"
            onClick={onSelect ?? handleOpenGallery}
            aria-label={onSelect ? `Show ${milestone.title}` : `View ${milestone.title} screenshot`}
            className="group/visual relative z-10 block h-full w-full cursor-pointer overflow-hidden rounded-xl text-left focus-ring"
          >
            <div
              className={cn(
                "relative h-full w-full",
                isContainedImage && "flex items-center justify-center p-2.5 sm:p-3",
              )}
            >
              {isContainedImage ? (
                <Image
                  draggable={false}
                  src={screenshot.src}
                  alt={screenshot.alt}
                  width={screenshot.width ?? 1024}
                  height={screenshot.height ?? 521}
                  sizes="(min-width: 1280px) 740px, (min-width: 1024px) 54vw, 78vw"
                  className="h-auto max-h-full w-full rounded-lg border border-border/80 object-contain shadow-sm transition-transform duration-300 group-hover/visual:scale-[1.02] motion-reduce:group-hover/visual:scale-100"
                />
              ) : (
                <Image
                  draggable={false}
                  src={screenshot.src}
                  alt={screenshot.alt}
                  fill
                  sizes="(min-width: 1280px) 740px, (min-width: 1024px) 54vw, 78vw"
                  className="object-cover transition-transform duration-300 group-hover/visual:scale-[1.02] motion-reduce:group-hover/visual:scale-100"
                />
              )}
            </div>

            {!onSelect && <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2.5 right-2.5 z-10 inline-flex h-7 w-7 items-center justify-center rounded-full border border-border-accent/60 bg-bg-secondary/90 text-text-primary opacity-0 shadow-sm backdrop-blur-md transition-opacity duration-200 group-hover/visual:opacity-100 group-focus-visible/visual:opacity-100"
            >
              <Expand className="h-3.5 w-3.5 text-accent-secondary" />
            </span>}
          </button>
        ) : (
          <div className="relative h-full w-full">
            <div
              aria-hidden="true"
              className="flex h-full w-full items-center justify-center p-4 sm:p-5"
            >
              <VoiceAiDiagram />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2"
            >
              <span className="rounded-md border border-border/80 bg-bg-secondary/90 px-2 py-0.5 font-mono text-[0.6875rem] font-medium tracking-[0.06em] text-text-muted tabular-nums">
                {formattedPosition}
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-md border border-border/80 bg-bg-secondary/95 px-2 py-0.5 text-[0.6875rem] font-medium text-text-secondary">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                <span>{milestone.category}</span>
              </span>
            </div>
          </div>
        )}
      </div>

      {hasOpenedGallery && screenshot && (
        <ProjectImageGallery
          isOpen={isGalleryOpen}
          title={milestone.title}
          category={milestone.category}
          images={[screenshot]}
          activeIndex={0}
          direction={0}
          onNavigate={handleNoopNavigate}
          onClose={handleCloseGallery}
          returnFocusToRef={triggerRef}
        />
      )}
    </>
  );
}
