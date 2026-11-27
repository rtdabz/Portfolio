"use client";

import { useMemo, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { useActiveSection } from "@/hooks/use-active-section";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { MOTION_EASING } from "@/lib/animations";
import { cn } from "@/lib/cn";
import { scrollToSectionById } from "@/lib/navigation";
import type { NavigationItem, SectionId } from "@/types/portfolio";

interface FooterNavigationProps {
  heading: string;
  items: readonly NavigationItem[];
}

export function FooterNavigation({ heading, items }: FooterNavigationProps) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotionPreference();

  const sectionIds = useMemo(
    () => items.map((item) => item.id),
    [items],
  );

  const { activeSection, selectSection } = useActiveSection<SectionId>({
    sectionIds,
    defaultSection: "home",
    enabled: pathname === "/",
  });

  const handleLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    targetId: SectionId,
  ) => {
    if (pathname !== "/") {
      return;
    }

    event.preventDefault();
    selectSection(targetId);
    scrollToSectionById(targetId, prefersReducedMotion);
  };

  return (
    <div className="space-y-3.5">
      <h2 className="text-xs font-semibold uppercase tracking-[0.08em] text-text-muted">
        {heading}
      </h2>

      <nav aria-label="Footer navigation">
        <ul className="grid grid-cols-2 gap-x-6 gap-y-2 md:grid-cols-1 lg:grid-cols-2 lg:gap-x-8">
          {items.map((item) => {
            const isActive =
              pathname === "/projects"
                ? item.id === "projects"
                : pathname === "/" && activeSection === item.id;

            return (
              <li key={item.id}>
                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { x: 2 }}
                  transition={{ duration: 0.16, ease: MOTION_EASING }}
                  className="inline-flex"
                >
                  <Link
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={(event) => handleLinkClick(event, item.id)}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-sm py-1 text-sm transition-colors duration-150 focus-ring",
                      isActive
                        ? "font-medium text-text-primary"
                        : "text-text-secondary hover:text-text-primary",
                    )}
                  >
                    <span
                      className={cn(
                        "h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-150",
                        isActive ? "bg-accent" : "bg-border",
                      )}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </Link>
                </motion.div>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
