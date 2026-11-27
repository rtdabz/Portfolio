import type { HTMLAttributes, LabelHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { TYPOGRAPHY_SCALE } from "@/lib/design-tokens";

export type HeadingVariant = "display" | "section" | "subheading";
export type TextTone = "primary" | "secondary" | "muted" | "accent";

const TONE_CLASSES: Record<TextTone, string> = {
  primary: "text-text-primary",
  secondary: "text-text-secondary",
  muted: "text-text-muted",
  accent: "text-accent-secondary",
};

const HEADING_ELEMENT_DEFAULTS: Record<HeadingVariant, "h1" | "h2" | "h3"> = {
  display: "h1",
  section: "h2",
  subheading: "h3",
};

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  children: ReactNode;
  variant?: HeadingVariant;
  as?: "h1" | "h2" | "h3" | "h4";
  tone?: TextTone;
}

export function Heading({
  children,
  variant = "section",
  as,
  tone = "primary",
  className,
  ...props
}: HeadingProps) {
  const Component = as ?? HEADING_ELEMENT_DEFAULTS[variant];

  return (
    <Component
      className={cn(TYPOGRAPHY_SCALE[variant], TONE_CLASSES[tone], className)}
      {...props}
    >
      {children}
    </Component>
  );
}

export type TextVariant = "body" | "bodyLarge" | "description" | "meta";

export interface TextProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  variant?: TextVariant;
  as?: "p" | "span" | "div";
  tone?: TextTone;
}

const TEXT_DEFAULT_TONES: Record<TextVariant, TextTone> = {
  body: "secondary",
  bodyLarge: "secondary",
  description: "secondary",
  meta: "muted",
};

export function Text({
  children,
  variant = "body",
  as: Component = "p",
  tone,
  className,
  ...props
}: TextProps) {
  const resolvedTone = tone ?? TEXT_DEFAULT_TONES[variant];

  return (
    <Component
      className={cn(TYPOGRAPHY_SCALE[variant], TONE_CLASSES[resolvedTone], className)}
      {...props}
    >
      {children}
    </Component>
  );
}

export type LabelProps = LabelHTMLAttributes<HTMLLabelElement> & {
  children: ReactNode;
  as?: "label" | "span" | "p";
  tone?: TextTone;
};

export function Label({
  children,
  as: Component = "span",
  tone = "accent",
  className,
  ...props
}: LabelProps) {
  if (Component === "label") {
    return (
      <label
        className={cn(TYPOGRAPHY_SCALE.label, TONE_CLASSES[tone], className)}
        {...props}
      >
        {children}
      </label>
    );
  }

  return (
    <Component
      className={cn(TYPOGRAPHY_SCALE.label, TONE_CLASSES[tone], className)}
      {...(props as HTMLAttributes<HTMLElement>)}
    >
      {children}
    </Component>
  );
}
