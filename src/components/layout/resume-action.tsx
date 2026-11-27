"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, FileText } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import {
  popoverVariants,
  reducedMotionVariants,
  subtleButtonInteraction,
} from "@/lib/animations";
import { cn } from "@/lib/cn";
import type { ResumeConfig } from "@/types/portfolio";

interface ResumeActionProps {
  resume: ResumeConfig;
  fullWidth?: boolean;
  onAction?: () => void;
  className?: string;
}

export function ResumeAction({
  resume,
  fullWidth = false,
  onAction,
  className,
}: ResumeActionProps) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotionPreference();
  const [showUnavailableNotice, setShowUnavailableNotice] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const noticeId = useId();

  useEffect(() => {
    if (!showUnavailableNotice) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setShowUnavailableNotice(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShowUnavailableNotice(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [showUnavailableNotice]);

  const sharedClasses = buttonVariants({
    variant: "outline",
    size: fullWidth ? "lg" : "sm",
    fullWidth,
    className: cn(
      "border-accent/45 bg-accent/10 text-text-primary hover:border-accent-secondary/80 hover:bg-accent/20",
      className,
    ),
  });

  if (resume.href) {
    const isFileOrExternal =
      /^(https?:\/\/)/i.test(resume.href) || /\.pdf$/i.test(resume.href);

    if (!isFileOrExternal) {
      return (
        <motion.div
          whileHover={prefersReducedMotion ? undefined : subtleButtonInteraction.whileHover}
          whileTap={prefersReducedMotion ? undefined : subtleButtonInteraction.whileTap}
          className={fullWidth ? "w-full" : undefined}
        >
          <Link
            href={resume.href}
            aria-current={pathname === resume.href ? "page" : undefined}
            onClick={() => onAction?.()}
            className={cn(
              sharedClasses,
              pathname === resume.href && "border-accent-secondary/80 bg-accent/20",
            )}
          >
            <FileText className="h-3.5 w-3.5 shrink-0 text-accent-secondary" aria-hidden="true" />
            <span>{resume.label}</span>
          </Link>
        </motion.div>
      );
    }

    return (
      <motion.a
        href={resume.href}
        target="_blank"
        rel="noopener noreferrer"
        download={resume.downloadName}
        onClick={() => onAction?.()}
        whileHover={prefersReducedMotion ? undefined : subtleButtonInteraction.whileHover}
        whileTap={prefersReducedMotion ? undefined : subtleButtonInteraction.whileTap}
        className={sharedClasses}
      >
        <FileText className="h-3.5 w-3.5 shrink-0 text-accent-secondary" aria-hidden="true" />
        <span>{resume.label}</span>
        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-75" aria-hidden="true" />
      </motion.a>
    );
  }

  return (
    <div ref={containerRef} className={cn("relative", fullWidth && "w-full")}>
      <motion.button
        type="button"
        aria-expanded={showUnavailableNotice}
        aria-controls={showUnavailableNotice ? noticeId : undefined}
        onClick={() => {
          setShowUnavailableNotice((prev) => !prev);
        }}
        whileHover={prefersReducedMotion ? undefined : subtleButtonInteraction.whileHover}
        whileTap={prefersReducedMotion ? undefined : subtleButtonInteraction.whileTap}
        className={sharedClasses}
      >
        <FileText className="h-3.5 w-3.5 shrink-0 text-accent-secondary" aria-hidden="true" />
        <span>{resume.label}</span>
      </motion.button>

      <AnimatePresence>
        {showUnavailableNotice && (
          <motion.div
            id={noticeId}
            role="status"
            aria-live="polite"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={prefersReducedMotion ? reducedMotionVariants : popoverVariants}
            className={cn(
              "rounded-lg border border-border bg-surface-elevated px-3.5 py-2.5 text-xs leading-relaxed text-text-secondary",
              fullWidth
                ? "mt-2.5 w-full"
                : "absolute top-full right-0 z-50 mt-2 w-64",
            )}
          >
            <span className="font-medium text-text-primary">Resume coming soon. </span>
            {resume.unavailableMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
