import type { MouseEvent } from "react";
import Link from "next/link";
import type { BrandIdentity } from "@/types/portfolio";
import { cn } from "@/lib/cn";

interface BrandLogoProps {
  brand: BrandIdentity;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
}

export function BrandLogo({ brand, onClick, className }: BrandLogoProps) {
  return (
    <Link
      href={brand.href}
      onClick={onClick}
      aria-label={`${brand.name} — ${brand.role}`}
      className={cn(
        "group inline-flex shrink-0 items-center gap-2 rounded-md py-1 text-[0.9375rem] font-semibold tracking-[-0.02em] text-text-primary whitespace-nowrap focus-ring sm:text-base",
        className,
      )}
    >
      <span>{brand.name}</span>
      <span
        className="h-1.5 w-1.5 rounded-full bg-accent transition-transform duration-200 group-hover:scale-125"
        aria-hidden="true"
      />
    </Link>
  );
}
