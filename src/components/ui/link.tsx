import type { AnchorHTMLAttributes, ComponentProps, ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

export type LinkVariant = "default" | "muted" | "accent" | "nav" | "unstyled";

const LINK_VARIANT_CLASSES: Record<LinkVariant, string> = {
  default:
    "text-text-primary underline decoration-border underline-offset-4 hover:text-accent-secondary hover:decoration-accent-secondary",
  muted:
    "text-text-secondary hover:text-text-primary",
  accent:
    "text-accent-secondary hover:text-text-primary underline decoration-accent/40 underline-offset-4 hover:decoration-accent-secondary",
  nav:
    "text-sm font-medium text-text-secondary hover:text-text-primary",
  unstyled: "",
};

export interface LinkStyleOptions {
  variant?: LinkVariant;
  className?: string;
}

export function linkVariants({
  variant = "default",
  className,
}: LinkStyleOptions = {}): string {
  return cn(
    "inline-flex items-center gap-1.5 rounded-sm focus-ring",
    LINK_VARIANT_CLASSES[variant],
    className,
  );
}

const EXTERNAL_PROTOCOL_PATTERN = /^(https?:\/\/|mailto:|tel:)/i;

export function isExternalHref(href: string): boolean {
  return EXTERNAL_PROTOCOL_PATTERN.test(href);
}

export interface AppLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  children: ReactNode;
  variant?: LinkVariant;
  external?: boolean;
  showExternalIcon?: boolean;
  prefetch?: ComponentProps<typeof Link>["prefetch"];
}

export function AppLink({
  href,
  children,
  variant = "default",
  external,
  showExternalIcon = false,
  className,
  target,
  rel,
  prefetch,
  ...props
}: AppLinkProps) {
  const isExternal = external ?? isExternalHref(href);
  const composedClassName = linkVariants({ variant, className });

  if (isExternal) {
    const resolvedTarget = target ?? (href.startsWith("http") ? "_blank" : undefined);
    const resolvedRel =
      rel ?? (resolvedTarget === "_blank" ? "noopener noreferrer" : undefined);

    return (
      <a
        href={href}
        target={resolvedTarget}
        rel={resolvedRel}
        className={composedClassName}
        {...props}
      >
        <span>{children}</span>
        {showExternalIcon && (
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-80" aria-hidden="true" />
        )}
      </a>
    );
  }

  return (
    <Link
      href={href}
      prefetch={prefetch}
      className={composedClassName}
      {...props}
    >
      {children}
    </Link>
  );
}
