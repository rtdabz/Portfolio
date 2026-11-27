import { SiteHeaderClient } from "@/components/layout/site-header-client";
import {
  BRAND_IDENTITY,
  NAVIGATION_ITEMS,
  RESUME_CONFIG,
} from "@/data/navigation";

export function SiteHeader() {
  return (
    <SiteHeaderClient
      roleTitle={BRAND_IDENTITY.role}
      items={NAVIGATION_ITEMS}
      resume={RESUME_CONFIG}
    />
  );
}
