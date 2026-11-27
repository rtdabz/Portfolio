"use client";

import type { MouseEvent } from "react";
import { usePathname } from "next/navigation";
import { BrandLogo } from "@/components/layout/brand-logo";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { scrollToSectionById } from "@/lib/navigation";
import type { BrandIdentity } from "@/types/portfolio";

interface FooterBrandProps {
  brand: BrandIdentity;
  description: string;
}

export function FooterBrand({ brand, description }: FooterBrandProps) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotionPreference();

  const handleBrandClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (pathname !== "/") {
      return;
    }

    event.preventDefault();
    scrollToSectionById("home", prefersReducedMotion);
  };

  return (
    <div className="max-w-md space-y-3">
      <div className="space-y-1.5">
        <BrandLogo brand={brand} onClick={handleBrandClick} />
        <p className="text-sm font-medium text-accent-secondary">
          {brand.role}
        </p>
      </div>

      <p className="text-sm leading-[1.65] text-text-secondary">
        {description}
      </p>
    </div>
  );
}
