export const THEME_COLOR_TOKENS = {
  dark: {
    background: "#0B0B0F",
    secondaryBackground: "#111116",
    cardSurface: "#17171F",
    elevatedSurface: "#1D1D26",
    primaryAccent: "#8B5CF6",
    secondaryAccent: "#A78BFA",
    primaryText: "#F5F5F7",
    secondaryText: "#A1A1AA",
    mutedText: "#71717A",
    border: "#27272F",
  },
  light: {
    background: "#FBFBFE",
    secondaryBackground: "#F3F2F8",
    cardSurface: "#FFFFFF",
    elevatedSurface: "#EAE8F5",
    primaryAccent: "#7C3AED",
    secondaryAccent: "#6D28D9",
    primaryText: "#111118",
    secondaryText: "#4B4B5C",
    mutedText: "#646478",
    border: "#E1DFEC",
  },
} as const;

export const COLOR_TOKENS = THEME_COLOR_TOKENS.dark;

export const LAYOUT_TOKENS = {
  breakpoints: {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    "2xl": 1536,
  },
  containerWidth: {
    narrow: "48rem",
    default: "88rem",
    wide: "90rem",
  },
} as const;

export const TYPOGRAPHY_SCALE = {
  display: "text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.08]",
  section: "text-[1.75rem] sm:text-3xl lg:text-[2.25rem] xl:text-[2.5rem] font-semibold tracking-[-0.025em] leading-[1.16]",
  subheading: "text-lg sm:text-xl font-semibold tracking-[-0.015em] leading-[1.35]",
  body: "text-base leading-[1.65]",
  bodyLarge: "text-base sm:text-lg leading-[1.65]",
  description: "text-[0.9375rem] sm:text-base lg:text-[1.0625rem] leading-[1.7]",
  label: "text-xs sm:text-[0.8125rem] font-semibold uppercase tracking-[0.12em] leading-[1.4]",
  meta: "text-xs font-medium tracking-[0.02em] leading-[1.4] tabular-nums",
} as const;
