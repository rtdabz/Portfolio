import { useId } from "react";
import { Code2 } from "lucide-react";
import { ReplitMark } from "@/components/icons/ReplitMark";
import { cn } from "@/lib/cn";

interface TechnologyLogoProps {
  name: string;
  className?: string;
  decorative?: boolean;
}

function normalizeTechKey(name: string): string {
  return name.trim().toLowerCase().replace(/[^a-z0-9]/g, "");
}

/**
 * Renders recognizable official technology marks with dual-theme brand colors
 * and consistent 16x16 alignment for technology pills and tickers.
 */
export function TechnologyLogo({
  name,
  className,
  decorative = true,
}: TechnologyLogoProps) {
  const gradientId = useId();
  const key = normalizeTechKey(name);
  const sizeClass = cn("h-4 w-4 shrink-0", className);
  const a11yProps = decorative
    ? ({ "aria-hidden": true } as const)
    : ({ "aria-hidden": undefined, role: "img", "aria-label": `${name} logo` } as const);

  switch (key) {
    case "laravel":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={sizeClass}
          style={{ color: "color-mix(in srgb, #FF3B30, #E11D12 var(--theme-light))" }}
          {...a11yProps}
        >
          <path
            d="M4.2 6.8 8 4.6l3.8 2.2v6.1l3.8-2.2 3.8 2.2v4.3l-7.6 4.4-7.6-4.4V6.8Zm3.8 2.2v6.1m3.8-2.2L8 15.1m7.6-2.2 3.8-2.2"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "php":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={sizeClass}
          {...a11yProps}
        >
          <ellipse
            cx="12"
            cy="12"
            rx="10.2"
            ry="6.4"
            style={{ fill: "color-mix(in srgb, #777BB4, #5B5EA6 var(--theme-light))" }}
          />
          <path
            d="M6.2 14.3V9.7h1.9c1 0 1.6.5 1.6 1.4 0 1-.6 1.5-1.6 1.5H7.2v1.7h-1Zm1-2.5h.8c.45 0 .7-.22.7-.66 0-.44-.25-.64-.7-.64h-.8v1.3Zm3.3 2.5V8.6h1v1.7h.95c.95 0 1.45.55 1.45 1.5v2.5h-1v-2.3c0-.5-.2-.75-.65-.75h-.75v3.05h-1Zm4.4 0V9.7h1.9c1 0 1.6.5 1.6 1.4 0 1-.6 1.5-1.6 1.5h-.9v1.7h-1Zm1-2.5h.8c.45 0 .7-.22.7-.66 0-.44-.25-.64-.7-.64h-.8v1.3Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "react":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={sizeClass}
          style={{ color: "color-mix(in srgb, #61DAFB, #0284C7 var(--theme-light))" }}
          {...a11yProps}
        >
          <circle cx="12" cy="12" r="1.9" fill="currentColor" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.4"
            ry="3.7"
            stroke="currentColor"
            strokeWidth="1.45"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.4"
            ry="3.7"
            transform="rotate(60 12 12)"
            stroke="currentColor"
            strokeWidth="1.45"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.4"
            ry="3.7"
            transform="rotate(120 12 12)"
            stroke="currentColor"
            strokeWidth="1.45"
          />
        </svg>
      );

    case "typescript":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={sizeClass}
          {...a11yProps}
        >
          <rect
            x="2.5"
            y="2.5"
            width="19"
            height="19"
            rx="3.2"
            style={{ fill: "color-mix(in srgb, #3178C6, #2563EB var(--theme-light))" }}
          />
          <path
            d="M6.8 11.4h4.7m-2.35 0v6.3m4.45-5c0-.78.65-1.35 1.65-1.35.85 0 1.48.4 1.72 1.05m-3.37.3c0 .95.85 1.3 1.72 1.62.88.35 1.72.72 1.72 1.78 0 .95-.82 1.6-1.85 1.6-.95 0-1.62-.42-1.95-1.08"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "javascript":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={sizeClass}
          {...a11yProps}
        >
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.2" fill="#F7DF1E" />
          <path
            d="M11.1 11.4v4.6a1.75 1.75 0 0 1-1.75 1.75h-.45m5.1-5.15c0-.75.62-1.25 1.55-1.25.82 0 1.42.38 1.62 1m-3.17.25c0 .9.8 1.24 1.62 1.55.85.34 1.65.7 1.65 1.72 0 .9-.78 1.53-1.78 1.53-.92 0-1.56-.4-1.86-1.02"
            stroke="#111118"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "nextjs":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={cn(sizeClass, "text-text-primary")}
          {...a11yProps}
        >
          <circle
            cx="12"
            cy="12"
            r="9.25"
            fill="var(--color-surface)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M9 15.6V8.4l8.3 10.7M15 8.4v4.7"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "mysql":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={sizeClass}
          {...a11yProps}
        >
          {/* Leaping dolphin silhouette in MySQL teal-blue with orange fin accent */}
          <path
            d="M4.2 15.8c1.6-4.7 5.2-8.8 10.4-9.8 1.8-.35 3.3.2 4.3 1.25-.9.3-1.65.7-2.25 1.2 1 .4 2.1.4 3.15.05-.65 1.5-2.05 2.45-3.75 2.65-2.75.32-4.85 1.9-5.95 4.35-.45 1-.75 1.85-.8 2.65-1.35-.75-2.7-1.4-5.1-2.35Z"
            style={{ fill: "color-mix(in srgb, #2BA6CB, #00758F var(--theme-light))" }}
          />
          <path
            d="M11.6 7.4c.55-1.5 1.55-2.5 2.95-2.9-.3.95-.25 1.85.15 2.65"
            style={{ stroke: "color-mix(in srgb, #F59E0B, #D97706 var(--theme-light))" }}
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5.5 19.2c3.2.7 6.8.7 13-.2"
            style={{ stroke: "color-mix(in srgb, #F59E0B, #D97706 var(--theme-light))" }}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case "sqlite":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={sizeClass}
          {...a11yProps}
        >
          <path
            d="M5.5 3.5h8.8l4.2 4.2v12.8a1.5 1.5 0 0 1-1.5 1.5H5.5A1.5 1.5 0 0 1 4 20.5V5a1.5 1.5 0 0 1 1.5-1.5Z"
            style={{ fill: "color-mix(in srgb, #0F80CC, #0369A1 var(--theme-light))" }}
          />
          <path
            d="M14.3 3.5v4.2h4.2"
            style={{ fill: "color-mix(in srgb, #7DD3FC, #38BDF8 var(--theme-light))" }}
          />
          <path
            d="M8.2 17.8c1.4-4.2 3.8-7.6 7.5-9.8-.7 2.8-1.9 5.3-4.3 7.3-.9.75-2 1.55-3.2 2.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "vite":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={sizeClass}
          {...a11yProps}
        >
          <path
            d="M21 5.2 12.45 20.5a.5.5 0 0 1-.88 0L3 5.2a.5.5 0 0 1 .53-.73l8.47 1.5a.5.5 0 0 0 .18 0l8.29-1.5a.5.5 0 0 1 .53.73Z"
            style={{ fill: "color-mix(in srgb, #7C84FF, #646CFF var(--theme-light))" }}
          />
          <path
            d="m15.6 3.5-5.6 1.1-.6 6.2 2.9-.7-.8 4.4 4.2-6.2-2.7.6 2.6-5.4Z"
            fill="#FFD62E"
          />
        </svg>
      );

    case "electron":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={sizeClass}
          style={{ color: "color-mix(in srgb, #9FEAF9, #0E7490 var(--theme-light))" }}
          {...a11yProps}
        >
          <circle cx="12" cy="12" r="1.75" fill="currentColor" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="4.2"
            transform="rotate(35 12 12)"
            stroke="currentColor"
            strokeWidth="1.45"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="4.2"
            transform="rotate(-35 12 12)"
            stroke="currentColor"
            strokeWidth="1.45"
          />
          <circle cx="6.2" cy="8.2" r="1.35" fill="currentColor" />
          <circle cx="17.8" cy="15.8" r="1.35" fill="currentColor" />
        </svg>
      );

    case "gemini":
    case "geminiliveapi":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={sizeClass}
          {...a11yProps}
        >
          <defs>
            <linearGradient id={gradientId} x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="55%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#C084FC" />
            </linearGradient>
          </defs>
          <path
            d="M12 2.2c.9 5.3 4.5 8.9 9.8 9.8-5.3.9-8.9 4.5-9.8 9.8-.9-5.3-4.5-8.9-9.8-9.8 5.3-.9 8.9-4.5 9.8-9.8Z"
            fill={`url(#${gradientId})`}
          />
        </svg>
      );

    case "replit":
      return (
        <ReplitMark
          className={sizeClass}
          style={{ color: "color-mix(in srgb, #FB923C, #EA580C var(--theme-light))" }}
          {...a11yProps}
        />
      );

    case "tailwindcss":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={sizeClass}
          style={{ color: "color-mix(in srgb, #38BDF8, #0284C7 var(--theme-light))" }}
          {...a11yProps}
        >
          <path
            d="M7.5 10.5c1-2.3 2.7-3.4 5-3.4 2.4 0 3.3 1.4 4.3 2.1.7.5 1.3.7 2.2.3-1 2.3-2.7 3.4-5 3.4-2.4 0-3.3-1.4-4.3-2.1-.7-.5-1.3-.7-2.2-.3ZM3.5 15.5c1-2.3 2.7-3.4 5-3.4 2.4 0 3.3 1.4 4.3 2.1.7.5 1.3.7 2.2.3-1 2.3-2.7 3.4-5 3.4-2.4 0-3.3-1.4-4.3-2.1-.7-.5-1.3-.7-2.2-.3Z"
            fill="currentColor"
          />
        </svg>
      );

    case "docker":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={sizeClass}
          style={{ color: "color-mix(in srgb, #38BDF8, #0284C7 var(--theme-light))" }}
          {...a11yProps}
        >
          <path
            d="M8.5 7.5h2.5V10H8.5V7.5Zm3 0H14V10h-2.5V7.5Zm-6 3H8V13H5.5v-2.5Zm3 0H11V13H8.5v-2.5Zm3 0H14V13h-2.5v-2.5Zm3 0H17V13h-2.5v-2.5Zm-3-6H14V7h-2.5V4.5Z"
            fill="currentColor"
          />
          <path
            d="M3.2 13.8h15.2c.9 0 1.8-.35 2.4-.95.2.95-.05 2-.65 2.9-1.2 1.85-3.45 2.95-6.65 2.95-4.85 0-8.75-2.05-10.3-4.9Z"
            fill="currentColor"
          />
        </svg>
      );

    case "inertiajs":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={sizeClass}
          style={{ color: "color-mix(in srgb, #A78BFA, #7C3AED var(--theme-light))" }}
          {...a11yProps}
        >
          <path
            d="M4.5 7.5 9.5 12l-5 4.5h3.8L13.3 12l-5-4.5H4.5Zm7 0L16.5 12l-5 4.5h3.8L20.3 12l-5-4.5h-3.8Z"
            fill="currentColor"
          />
        </svg>
      );

    case "axios":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={sizeClass}
          style={{ color: "color-mix(in srgb, #A78BFA, #5A29E4 var(--theme-light))" }}
          {...a11yProps}
        >
          <path
            d="M11 4.5v11.8l-3.2-2.6L11 4.5Zm2 15V7.7l3.2 2.6L13 19.5Z"
            fill="currentColor"
          />
        </svg>
      );

    case "html":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={sizeClass}
          style={{ color: "color-mix(in srgb, #FB7185, #E34F26 var(--theme-light))" }}
          {...a11yProps}
        >
          <path
            d="M4.5 3.5h15l-1.4 14.4L12 20.5l-6.1-2.6L4.5 3.5Z"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M15.5 8H8.8l.3 3.5h5.8l-.4 4.1-2.5.8-2.5-.8-.2-1.8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "css":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={sizeClass}
          style={{ color: "color-mix(in srgb, #60A5FA, #1572B6 var(--theme-light))" }}
          {...a11yProps}
        >
          <path
            d="M4.5 3.5h15l-1.4 14.4L12 20.5l-6.1-2.6L4.5 3.5Z"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 8h7l-.3 3.5H9.5m5.4 0-.4 4.1-2.5.8-2.5-.8-.1-1.6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "bootstrap":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={sizeClass}
          style={{ color: "color-mix(in srgb, #A78BFA, #7952B3 var(--theme-light))" }}
          {...a11yProps}
        >
          <rect x="3" y="4" width="18" height="16" rx="3.5" fill="currentColor" />
          <path
            d="M9 8h3.4c1.3 0 2.1.65 2.1 1.7 0 .75-.42 1.3-1.15 1.55.9.22 1.45.88 1.45 1.85 0 1.2-.92 1.9-2.35 1.9H9V8Zm1.45 2.75h1.6c.62 0 .98-.3.98-.82 0-.52-.36-.8-.98-.8h-1.6v1.62Zm0 3.12h1.75c.72 0 1.12-.32 1.12-.9 0-.56-.4-.88-1.12-.88h-1.75v1.78Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "java":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={sizeClass}
          style={{ color: "color-mix(in srgb, #FB923C, #EA580C var(--theme-light))" }}
          {...a11yProps}
        >
          <path
            d="M7 11.5h8.5v3.3a4.25 4.25 0 0 1-8.5 0v-3.3Zm8.5.7h1.3a1.7 1.7 0 0 1 0 3.4h-1.3M6 19.5h10.5M9.5 4.5c-.8 1.1.8 1.9 0 3m3.3-3.5c-.8 1.1.8 1.9 0 3"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "recharts":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={sizeClass}
          style={{ color: "color-mix(in srgb, #2DD4BF, #0D9488 var(--theme-light))" }}
          {...a11yProps}
        >
          <path
            d="M4.5 19.5h15M6.5 16v-4.5m4 4.5V8m4 8v-6m4 6V5.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    default:
      return (
        <Code2
          className={cn(sizeClass, "text-accent-secondary")}
          {...a11yProps}
        />
      );
  }
}
