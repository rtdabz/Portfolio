import type { SocialLink } from "@/types/portfolio";

export interface ConfigurableSocialLink extends Omit<SocialLink, "href"> {
  href: string | null;
  ariaLabel: string;
}

/**
 * Configure actual profile URLs or mailto address when available.
 * Links with `href: null` remain hidden in the UI.
 */
export const SOCIAL_LINKS: readonly ConfigurableSocialLink[] = [
  {
    platform: "github",
    label: "GitHub",
    ariaLabel: "Visit Richie Dadubo on GitHub",
    href: null,
  },
  {
    platform: "linkedin",
    label: "LinkedIn",
    ariaLabel: "Visit Richie Dadubo on LinkedIn",
    href: null,
  },
  {
    platform: "email",
    label: "Email",
    ariaLabel: "Send an email to Richie Dadubo",
    href: null,
  },
] as const;

export function getConfiguredSocialLinks(): SocialLink[] {
  return SOCIAL_LINKS.filter(
    (link): link is ConfigurableSocialLink & { href: string } =>
      typeof link.href === "string" && link.href.trim().length > 0,
  ).map(({ platform, label, ariaLabel, href }) => ({
    platform,
    label,
    ariaLabel,
    href: href.trim(),
  }));
}
