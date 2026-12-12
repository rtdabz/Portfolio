"use client";

import { motion } from "motion/react";
import {
  ArrowRight,
  Compass,
  MessageSquare,
} from "lucide-react";
import { usePortfolioChat } from "@/components/chatbot/chat-context";
import { buttonVariants } from "@/components/ui/button";
import { useMagneticPointer } from "@/components/ui/interactive-card";
import type {
  ContactChannelLink,
  ContactChannelPlatform,
  ContactSectionData,
} from "@/data/contact";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import {
  MOTION_EASING,
  VIEWPORT_CONFIG,
  createFadeSlideUpVariants,
  reducedMotionVariants,
  subtleButtonInteraction,
} from "@/lib/animations";

interface ContactLinksProps {
  content: ContactSectionData;
  channels: readonly ContactChannelLink[];
}

const CHANNEL_ICON_PATHS: Record<ContactChannelPlatform, readonly string[]> = {
  gmail: [
    "M2 7.2C2 5.3 4.15 4.25 5.65 5.4L12 10.15L18.35 5.4C19.85 4.25 22 5.3 22 7.2V17.5A2 2 0 0 1 20 19.5H17V11.25L12 15L7 11.25V19.5H4A2 2 0 0 1 2 17.5Z",
  ],
  linkedin: [
    "M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z",
  ],
  facebook: [
    "M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95Z",
  ],
  whatsapp: [
    "M12.05 2a9.9 9.9 0 0 0-8.57 14.87L2 22l5.26-1.38A9.9 9.9 0 1 0 12.05 2ZM12.05 20.08a8.18 8.18 0 0 1-4.18-1.14l-.3-.18-3.12.82.83-3.04-.2-.31a8.18 8.18 0 1 1 6.97 3.85Z",
    "M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z",
  ],
};

export function ChannelIcon({ platform }: { platform: ContactChannelPlatform }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className="h-[18px] w-[18px] shrink-0 transition-transform duration-150 group-hover/channel:scale-105 motion-reduce:group-hover/channel:scale-100"
      aria-hidden="true"
    >
      {CHANNEL_ICON_PATHS[platform].map((d, index) => (
        <path key={index} d={d} fillRule="evenodd" clipRule="evenodd" />
      ))}
    </svg>
  );
}

export function ContactLinks({ content, channels }: ContactLinksProps) {
  const prefersReducedMotion = useReducedMotionPreference();
  const { openChat } = usePortfolioChat();
  const magnet = useMagneticPointer();

  const cardVariants = prefersReducedMotion
    ? reducedMotionVariants
    : createFadeSlideUpVariants({ distance: 14, duration: 0.48, delay: 0.08 });

  return (
    <motion.div
      initial={prefersReducedMotion ? false : "hidden"}
      animate={prefersReducedMotion ? "visible" : undefined}
      whileInView={prefersReducedMotion ? undefined : "visible"}
      viewport={VIEWPORT_CONFIG}
      variants={cardVariants}
      className="min-w-0 border-t border-border pt-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10"
    >
      <div className="space-y-6">
        <div className="flex items-start gap-3.5">
          <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-accent/60 bg-accent/10 text-accent-secondary">
            <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
          </span>

          <div className="space-y-1.5">
            <h3 className="text-base font-semibold tracking-[-0.015em] text-text-primary sm:text-lg">
              {content.assistantTitle}
            </h3>
            <p className="text-sm leading-[1.65] text-text-secondary">
              {content.assistantNote}
            </p>
          </div>
        </div>

        <motion.button
          {...magnet}
          type="button"
          onClick={(event) => openChat(event.currentTarget)}
          whileHover={
            prefersReducedMotion ? undefined : subtleButtonInteraction.whileHover
          }
          whileTap={
            prefersReducedMotion ? undefined : subtleButtonInteraction.whileTap
          }
          className={buttonVariants({
            variant: "primary",
            size: "lg",
            fullWidth: true,
            className: "group magnetic-action sm:w-auto",
          })}
        >
          <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{content.chatButtonLabel}</span>
          <ArrowRight
            className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0"
            aria-hidden="true"
          />
        </motion.button>

        {channels.length > 0 && (
          <div className="border-t border-border/80 pt-5">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.08em] text-text-muted">
              {content.channelsHeading}
            </p>

            <nav aria-label={content.channelsHeading}>
              <ul className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                {channels.map((channel) => {
                  const visibleText =
                    channel.platform === "gmail"
                      ? channel.href.replace(/^mailto:/i, "")
                      : channel.label;

                  return (
                    <li key={channel.platform}>
                      <motion.a
                        href={channel.href}
                        target={channel.external ? "_blank" : undefined}
                        rel={channel.external ? "noopener noreferrer" : undefined}
                        aria-label={channel.ariaLabel}
                        whileHover={
                          prefersReducedMotion
                            ? undefined
                            : {
                                y: -2,
                                transition: { duration: 0.16, ease: MOTION_EASING },
                              }
                        }
                        whileTap={
                          prefersReducedMotion
                            ? undefined
                            : {
                                scale: 0.98,
                                transition: { duration: 0.1, ease: MOTION_EASING },
                              }
                        }
                        className="group/channel inline-flex items-center gap-2 rounded-xl border border-border bg-bg-secondary px-3.5 py-2.5 text-xs font-medium text-text-secondary [box-shadow:var(--shadow-card-inset)] transition-[color,background-color,border-color,box-shadow] duration-150 hover:border-border-accent hover:bg-surface hover:text-text-primary hover:[box-shadow:var(--shadow-icon-hover)] focus-ring sm:text-[0.8125rem]"
                      >
                        <ChannelIcon platform={channel.platform} />
                        <span className="break-all">{visibleText}</span>
                      </motion.a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        )}
      </div>
    </motion.div>
  );
}
