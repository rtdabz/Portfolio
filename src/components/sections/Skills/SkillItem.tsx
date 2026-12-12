"use client";

import { motion } from "motion/react";
import { ReplitMark } from "@/components/icons/ReplitMark";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { MOTION_EASING } from "@/lib/animations";
import type { SkillEntry, SkillLogoKey } from "@/types/portfolio";

interface SkillItemProps {
  skill: SkillEntry;
}

function SkillLogo({ logo }: { logo: SkillLogoKey }) {
  const sharedProps = {
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    className:
      "h-3.5 w-3.5 shrink-0 text-text-muted transition-colors duration-150 group-hover/skill:text-accent-secondary",
    "aria-hidden": true as const,
  };

  switch (logo) {
    case "html":
      return (
        <svg {...sharedProps}>
          <path
            d="M4.5 3.5h15l-1.4 14.4L12 20.5l-6.1-2.6L4.5 3.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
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
        <svg {...sharedProps}>
          <path
            d="M4.5 3.5h15l-1.4 14.4L12 20.5l-6.1-2.6L4.5 3.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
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
    case "javascript":
      return (
        <svg {...sharedProps}>
          <rect
            x="3.5"
            y="3.5"
            width="17"
            height="17"
            rx="3"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M10.5 11v4.3a1.7 1.7 0 0 1-1.7 1.7h-.4m5.1-5.4a1.6 1.6 0 0 1 1.6-1.1c.9 0 1.5.5 1.5 1.2 0 .9-.8 1.2-1.6 1.6-.8.4-1.5.8-1.5 1.7 0 .8.7 1.4 1.7 1.4.8 0 1.4-.4 1.7-1"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "typescript":
      return (
        <svg {...sharedProps}>
          <rect
            x="3.5"
            y="3.5"
            width="17"
            height="17"
            rx="3"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M7.5 10.5h4.2M9.6 10.5v6m4.1-4.8c0-.7.6-1.2 1.5-1.2.8 0 1.4.4 1.6 1m-3.1.2c0 .9.8 1.2 1.6 1.5.8.4 1.6.7 1.6 1.7s-.8 1.5-1.7 1.5c-.9 0-1.5-.4-1.8-1"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "react":
      return (
        <svg {...sharedProps}>
          <circle cx="12" cy="12" r="1.75" fill="currentColor" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(60 12 12)"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(120 12 12)"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      );
    case "nextjs":
      return (
        <svg {...sharedProps}>
          <circle
            cx="12"
            cy="12"
            r="8.5"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M9 15.5V8.5l8 10M15 8.5v4.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "tailwind":
      return (
        <svg {...sharedProps}>
          <path
            d="M7.5 10.5c1-2.3 2.7-3.4 5-3.4 2.4 0 3.3 1.4 4.3 2.1.7.5 1.3.7 2.2.3-1 2.3-2.7 3.4-5 3.4-2.4 0-3.3-1.4-4.3-2.1-.7-.5-1.3-.7-2.2-.3ZM3.5 15.5c1-2.3 2.7-3.4 5-3.4 2.4 0 3.3 1.4 4.3 2.1.7.5 1.3.7 2.2.3-1 2.3-2.7 3.4-5 3.4-2.4 0-3.3-1.4-4.3-2.1-.7-.5-1.3-.7-2.2-.3Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "laravel":
      return (
        <svg {...sharedProps}>
          <path
            d="M4.5 6.5 8 4.5l3.5 2v6.2l3.5-2 3.5 2v4l-7 4-7-4V6.5Zm3.5 2.2v6.6m3.5-2.6L8 14.8m7-2.1 3.5-2"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "windows":
      return (
        <svg {...sharedProps}>
          <path
            d="M4 5.5 11 4.5v7H4v-6Zm8.5-1.2L20 3.2v8.3h-7.5V4.3ZM4 13h7v7l-7-1v-6Zm8.5 0H20v8.3l-7.5-1.1V13Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "git":
      return (
        <svg {...sharedProps} fill="currentColor">
          <path d="M23.546 10.93 13.067.452a1.545 1.545 0 0 0-2.186 0L8.705 2.628l2.76 2.76a1.835 1.835 0 0 1 2.325 2.339l2.66 2.66a1.833 1.833 0 1 1-1.1 1.036l-2.481-2.48v6.53a1.833 1.833 0 1 1-1.504-.054V8.83a1.833 1.833 0 0 1-.997-2.408L7.647 3.7.453 10.893a1.548 1.548 0 0 0 0 2.187l10.479 10.467a1.545 1.545 0 0 0 2.186 0l10.428-10.43a1.547 1.547 0 0 0 0-2.187Z" />
        </svg>
      );
    case "github":
      return (
        <svg {...sharedProps} fill="currentColor">
          <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.64 1.22 3.28.93.1-.73.39-1.22.71-1.5-2.5-.29-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.8 10.8 0 0 1 5.6 0c2.15-1.45 3.09-1.15 3.09-1.15.62 1.55.23 2.7.12 2.98.72.79 1.15 1.79 1.15 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z" />
        </svg>
      );
    case "replit":
      return <ReplitMark {...sharedProps} />;
    case "figma":
      return (
        <svg {...sharedProps}>
          <path
            d="M9 12a3 3 0 0 1 3-3h0v6h0a3 3 0 0 1-3-3Zm0-6a3 3 0 0 1 3-3h0v6h0a3 3 0 0 1-3-3Zm6 0a3 3 0 0 1-3 3h0V3h0a3 3 0 0 1 3 3Zm-6 12a3 3 0 0 1 3-3h0v3a3 3 0 0 1-6 0Zm6-6a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function SkillItem({ skill }: SkillItemProps) {
  const prefersReducedMotion = useReducedMotionPreference();

  return (
    <motion.li
      whileHover={
        prefersReducedMotion
          ? undefined
          : {
              y: -1.5,
              transition: { duration: 0.16, ease: MOTION_EASING },
            }
      }
      className="group/skill inline-flex max-w-full items-center gap-2 py-1 pr-3 text-sm font-medium leading-snug text-text-secondary transition-colors hover:text-text-primary"
    >
      {skill.logo && <SkillLogo logo={skill.logo} />}
      <span className="break-words">{skill.name}</span>
    </motion.li>
  );
}
