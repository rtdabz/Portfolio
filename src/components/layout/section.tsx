import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type SectionSpacing = "none" | "compact" | "default" | "spacious";
export type SectionSurface = "transparent" | "secondary";
export type SectionBorder = "none" | "top" | "bottom" | "both";

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  spacing?: SectionSpacing;
  surface?: SectionSurface;
  bordered?: SectionBorder;
}

const SECTION_SPACING_CLASSES: Record<SectionSpacing, string> = {
  none: "",
  compact: "py-12 sm:py-16",
  default: "py-16 sm:py-20 lg:py-24",
  spacious: "py-20 sm:py-24 lg:py-32",
};

const SECTION_SURFACE_CLASSES: Record<SectionSurface, string> = {
  transparent: "bg-transparent",
  secondary: "bg-bg-secondary",
};

const SECTION_BORDER_CLASSES: Record<SectionBorder, string> = {
  none: "",
  top: "border-t border-border",
  bottom: "border-b border-border",
  both: "border-y border-border",
};

export function Section({
  children,
  spacing = "default",
  surface = "transparent",
  bordered = "none",
  className,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        "relative w-full",
        SECTION_SPACING_CLASSES[spacing],
        SECTION_SURFACE_CLASSES[surface],
        SECTION_BORDER_CLASSES[bordered],
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}
