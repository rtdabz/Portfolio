"use client";

import { useCallback, useMemo, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/layout/container";
import { MobileNavMenu } from "@/components/layout/mobile-nav-menu";
import { ResumeAction } from "@/components/layout/resume-action";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { useActiveSection } from "@/hooks/use-active-section";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { useScrolled } from "@/hooks/use-scrolled";
import {
  NAV_INDICATOR_TRANSITION,
  subtleButtonInteraction,
} from "@/lib/animations";
import { cn } from "@/lib/cn";
import { scrollToSectionById } from "@/lib/navigation";
import type {
  NavigationItem,
  ResumeConfig,
  SectionId,
} from "@/types/portfolio";

interface SiteHeaderClientProps {
  roleTitle: string;
  items: readonly NavigationItem[];
  resume: ResumeConfig;
}

export function SiteHeaderClient({
  roleTitle,
  items,
  resume,
}: SiteHeaderClientProps) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotionPreference();
  const isScrolled = useScrolled(12);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  const sectionIds = useMemo(
    () => items.map((item) => item.id),
    [items],
  );

  const { activeSection, selectSection } = useActiveSection<SectionId>({
    sectionIds,
    defaultSection: "home",
    enabled: pathname === "/",
  });

  const resolvedActiveSection: SectionId | null =
    pathname === "/projects"
      ? "projects"
      : pathname === "/"
        ? activeSection
        : null;

  const handleCloseMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  const scrollToSectionOrTop = useCallback(
    (event: MouseEvent<HTMLAnchorElement>, targetId: SectionId) => {
      if (pathname !== "/") {
        return;
      }

      event.preventDefault();
      selectSection(targetId);
      scrollToSectionById(targetId, prefersReducedMotion);
    },
    [pathname, prefersReducedMotion, selectSection],
  );

  const handleNavClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>, item: NavigationItem) => {
      scrollToSectionOrTop(event, item.id);
    },
    [scrollToSectionOrTop],
  );

  const headerElevated = isScrolled || isMobileMenuOpen;

  return (
    <>
      <header
        data-scrolled={isScrolled ? "true" : "false"}
        className={cn(
          "sticky top-0 z-50 h-16 w-full border-b transition-colors duration-200 lg:h-[72px] print:hidden",
          headerElevated
            ? "border-border bg-bg-secondary/95 backdrop-blur-sm"
            : "border-transparent bg-bg/85",
        )}
      >
        <div className="header-entrance h-full">
          <Container className="flex h-full items-center justify-end gap-6">

            <div className="hidden items-center gap-6 lg:flex">
              <nav aria-label="Primary navigation">
                <ul className="flex items-center gap-1">
                  {items.map((item) => {
                    const isActive = resolvedActiveSection === item.id;

                    return (
                      <li key={item.id}>
                        <Link
                          href={item.href}
                          aria-current={isActive ? "location" : undefined}
                          onClick={(event) => handleNavClick(event, item)}
                          className={cn(
                            "relative inline-flex items-center px-3 py-2 text-sm font-medium whitespace-nowrap rounded-md transition-colors duration-150 focus-ring",
                            isActive
                              ? "text-text-primary"
                              : "text-text-secondary hover:text-text-primary",
                          )}
                        >
                          <span>{item.label}</span>
                          {isActive && (
                            <motion.span
                              layoutId="desktop-nav-active-indicator"
                              transition={
                                prefersReducedMotion
                                  ? { duration: 0.01 }
                                  : NAV_INDICATOR_TRANSITION
                              }
                              className="absolute inset-x-3 bottom-0.5 h-[2px] rounded-full bg-accent"
                              aria-hidden="true"
                            />
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="h-4 w-px bg-border" aria-hidden="true" />

              <div className="flex items-center gap-2.5">
                <ResumeAction resume={resume} />
                <ThemeToggle size="sm" />
              </div>
            </div>

            <div className="flex items-center gap-2 lg:hidden">
              <ThemeToggle size="md" />

              <motion.button
                ref={toggleButtonRef}
                type="button"
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-navigation-panel"
                aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                whileHover={prefersReducedMotion ? undefined : subtleButtonInteraction.whileHover}
                whileTap={prefersReducedMotion ? undefined : subtleButtonInteraction.whileTap}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-text-primary hover:border-border-accent hover:bg-surface-elevated focus-ring"
              >
                <span className="grid place-items-center" aria-hidden="true">
                  <Menu className={cn(
                    "col-start-1 row-start-1 size-5 motion-safe:transition-[opacity,rotate] motion-safe:duration-200",
                    isMobileMenuOpen && "opacity-0 motion-safe:-rotate-45",
                  )} />
                  <X className={cn(
                    "col-start-1 row-start-1 size-5 motion-safe:transition-[opacity,rotate] motion-safe:duration-200",
                    !isMobileMenuOpen && "opacity-0 motion-safe:rotate-45",
                  )} />
                </span>
              </motion.button>
            </div>
          </Container>
        </div>
      </header>

      <MobileNavMenu
        isOpen={isMobileMenuOpen}
        items={items}
        activeSection={resolvedActiveSection}
        roleTitle={roleTitle}
        resume={resume}
        toggleButtonRef={toggleButtonRef}
        onClose={handleCloseMobileMenu}
        onLinkClick={handleNavClick}
      />
    </>
  );
}
