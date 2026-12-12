"use client";

import { useEffect, useRef, type MouseEvent, type RefObject } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Container } from "@/components/layout/container";
import { ResumeAction } from "@/components/layout/resume-action";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import {
  mobileMenuBackdropVariants,
  mobileMenuPanelVariants,
  mobileNavItemVariants,
  mobileNavListVariants,
  reducedMotionVariants,
} from "@/lib/animations";
import { cn } from "@/lib/cn";
import type { NavigationItem, ResumeConfig, SectionId } from "@/types/portfolio";

interface MobileNavMenuProps {
  isOpen: boolean;
  items: readonly NavigationItem[];
  activeSection: SectionId | null;
  roleTitle: string;
  resume: ResumeConfig;
  toggleButtonRef: RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  onLinkClick: (event: MouseEvent<HTMLAnchorElement>, item: NavigationItem) => void;
}

export function MobileNavMenu({
  isOpen,
  items,
  activeSection,
  roleTitle,
  resume,
  toggleButtonRef,
  onClose,
  onLinkClick,
}: MobileNavMenuProps) {
  const prefersReducedMotion = useReducedMotionPreference();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const getFocusableElements = (): HTMLElement[] => {
      const elements: HTMLElement[] = [];
      if (toggleButtonRef.current) {
        elements.push(toggleButtonRef.current);
      }
      if (panelRef.current) {
        const inner = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        elements.push(...Array.from(inner));
      }
      return elements;
    };

    const focusTimer = window.requestAnimationFrame(() => {
      const firstLink = panelRef.current?.querySelector<HTMLElement>("a[href]");
      firstLink?.focus({ preventScroll: true });
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        toggleButtonRef.current?.focus({ preventScroll: true });
        return;
      }

      if (event.key === "Tab") {
        const focusable = getFocusableElements();
        if (focusable.length === 0) {
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;

        if (event.shiftKey && active === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [isOpen, onClose, toggleButtonRef]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="mobile-nav-backdrop"
            aria-hidden="true"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={prefersReducedMotion ? reducedMotionVariants : mobileMenuBackdropVariants}
            onClick={() => {
              onClose();
              toggleButtonRef.current?.focus({ preventScroll: true });
            }}
            className="fixed inset-x-0 top-16 bottom-0 z-40 bg-bg/80 backdrop-blur-sm lg:hidden"
          />

          <motion.div
            key="mobile-nav-panel"
            ref={panelRef}
            id="mobile-navigation-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={prefersReducedMotion ? reducedMotionVariants : mobileMenuPanelVariants}
            className="fixed inset-x-0 top-16 z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-border bg-bg-secondary lg:hidden"
          >
            <Container className="py-5">
              <p className="mb-4 border-b border-border pb-3 text-xs font-medium tracking-[0.04em] text-text-muted">
                {roleTitle}
              </p>

              <nav aria-label="Mobile navigation links">
                <motion.ul
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  variants={prefersReducedMotion ? reducedMotionVariants : mobileNavListVariants}
                  className="flex flex-col gap-1"
                >
                  {items.map((item) => {
                    const isActive = activeSection === item.id;

                    return (
                      <motion.li
                        key={item.id}
                        variants={
                          prefersReducedMotion ? reducedMotionVariants : mobileNavItemVariants
                        }
                      >
                        <Link
                          href={item.href}
                          aria-current={isActive ? "location" : undefined}
                          onClick={(event) => {
                            onLinkClick(event, item);
                            onClose();
                          }}
                          className={cn(
                            "flex min-h-11 items-center justify-between rounded-lg px-3.5 py-2.5 text-[0.9375rem] font-medium focus-ring",
                            isActive
                              ? "bg-surface text-text-primary"
                              : "text-text-secondary hover:bg-surface/60 hover:text-text-primary",
                          )}
                        >
                          <span className="flex items-center gap-3">
                            <span
                              className={cn(
                                "h-4 w-0.5 rounded-full transition-colors duration-150",
                                isActive ? "bg-accent" : "bg-transparent",
                              )}
                              aria-hidden="true"
                            />
                            <span>{item.label}</span>
                          </span>
                          {isActive && (
                            <span
                              className="h-1.5 w-1.5 rounded-full bg-accent-secondary"
                              aria-hidden="true"
                            />
                          )}
                        </Link>
                      </motion.li>
                    );
                  })}
                </motion.ul>
              </nav>

              <div className="mt-5 border-t border-border pt-5">
                <ResumeAction resume={resume} fullWidth onAction={onClose} />
              </div>
            </Container>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
