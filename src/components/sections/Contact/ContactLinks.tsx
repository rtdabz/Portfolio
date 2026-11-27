"use client";

import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Code2,
  Compass,
  Globe,
  Mail,
  MessageSquare,
} from "lucide-react";
import { usePortfolioChat } from "@/components/chatbot/chat-context";
import { buttonVariants } from "@/components/ui/button";
import type { ContactSectionData } from "@/data/contact";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import {
  VIEWPORT_CONFIG,
  createFadeSlideUpVariants,
  reducedMotionVariants,
  subtleButtonInteraction,
} from "@/lib/animations";
import type { SocialLink } from "@/types/portfolio";

interface ContactLinksProps {
  content: ContactSectionData;
  channels: readonly SocialLink[];
}

function ChannelIcon({ platform }: { platform: SocialLink["platform"] }) {
  const iconClass = "h-4 w-4 shrink-0";

  switch (platform) {
    case "github":
      return <Code2 className={iconClass} aria-hidden="true" />;
    case "linkedin":
      return <Briefcase className={iconClass} aria-hidden="true" />;
    case "email":
      return <Mail className={iconClass} aria-hidden="true" />;
    default:
      return <Globe className={iconClass} aria-hidden="true" />;
  }
}

export function ContactLinks({ content, channels }: ContactLinksProps) {
  const prefersReducedMotion = useReducedMotionPreference();
  const { openChat } = usePortfolioChat();

  const cardVariants = prefersReducedMotion
    ? reducedMotionVariants
    : createFadeSlideUpVariants({ distance: 14, duration: 0.48, delay: 0.08 });

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      variants={cardVariants}
      className="rounded-2xl border border-border border-t-accent/55 bg-bg p-6 shadow-[inset_0_1px_0_rgba(167,139,250,0.12)] sm:p-8"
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
            className: "group sm:w-auto",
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

            <ul className="flex flex-wrap gap-2.5">
              {channels.map((channel) => {
                const isHttp = /^https?:\/\//i.test(channel.href);

                return (
                  <li key={channel.platform}>
                    <a
                      href={channel.href}
                      target={isHttp ? "_blank" : undefined}
                      rel={isHttp ? "noopener noreferrer" : undefined}
                      aria-label={channel.ariaLabel ?? channel.label}
                      className="group/channel inline-flex items-center gap-2 rounded-lg border border-border bg-bg-secondary px-3.5 py-2 text-sm font-medium text-text-secondary transition-[color,background-color,border-color] duration-150 hover:border-border-accent hover:bg-surface hover:text-text-primary focus-ring"
                    >
                      <ChannelIcon platform={channel.platform} />
                      <span>{channel.label}</span>
                      {isHttp && (
                        <ArrowUpRight
                          className="h-3.5 w-3.5 opacity-60 transition-transform duration-150 group-hover/channel:translate-x-0.5 group-hover/channel:-translate-y-0.5 group-hover/channel:opacity-100"
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </motion.div>
  );
}
