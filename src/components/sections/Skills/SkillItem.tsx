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
      className="group/skill inline-flex max-w-full items-center gap-2 rounded-lg border border-border bg-bg-secondary px-3 py-1.5 text-xs font-medium leading-snug text-text-secondary transition-[color,background-color,border-color] duration-150 hover:border-border-accent hover:bg-surface hover:text-text-primary sm:text-[0.8125rem]"
    >
      {skill.logo && <SkillLogo logo={skill.logo} />}
      <span className="break-words">{skill.name}</span>
    </motion.li>
  );
}
