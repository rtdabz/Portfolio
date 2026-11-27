import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type SurfaceTone = "card" | "elevated" | "secondary";
export type SurfacePadding = "none" | "sm" | "md" | "lg";

const SURFACE_TONE_CLASSES: Record<SurfaceTone, string> = {
  card: "bg-surface border border-border",
  elevated: "bg-surface-elevated border border-border",
  secondary: "bg-bg-secondary border border-border",
};

const SURFACE_PADDING_CLASSES: Record<SurfacePadding, string> = {
  none: "",
  sm: "p-4 sm:p-5",
  md: "p-5 sm:p-6",
  lg: "p-6 sm:p-8",
};

export interface SurfaceProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  tone?: SurfaceTone;
  padding?: SurfacePadding;
  interactive?: boolean;
  as?: ElementType;
}

export function Surface({
  children,
  tone = "card",
  padding = "md",
  interactive = false,
  as: Component = "div",
  className,
  ...props
}: SurfaceProps) {
  return (
    <Component
      className={cn(
        "rounded-xl",
        SURFACE_TONE_CLASSES[tone],
        SURFACE_PADDING_CLASSES[padding],
        interactive &&
          "interactive-transition hover:border-border-accent hover:bg-surface-elevated",
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
