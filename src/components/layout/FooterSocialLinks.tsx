"use client";

import { motion } from "motion/react";
import {
  ArrowUpRight,
  Briefcase,
  Code2,
  Globe,
  Mail,
  MessageSquare,
} from "lucide-react";
import { usePortfolioChat } from "@/components/chatbot/chat-context";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { MOTION_EASING, subtleButtonInteraction } from "@/lib/animations";
import type { SocialLink } from "@/types/portfolio";

interface FooterSocialLinksProps {
  heading: string;
  channels: readonly SocialLink[];
  unavailableNote: string;
  assistantButtonLabel: string;
}

function FooterChannelIcon({ platform }: { platform: SocialLink["platform"] }) {
  const iconClass = "h-4 w-4 shrink-0 text-text-muted transition-colors duration-150 group-hover:text-accent-secondary";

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

export function FooterSocialLinks({
  heading,
  channels,
  unavailableNote,
  assistantButtonLabel,
}: FooterSocialLinksProps) {
  const prefersReducedMotion = useReducedMotionPreference();
  const { openChat } = usePortfolioChat();

  return (
    <div className="space-y-3.5">
      <h2 className="text-xs font-semibold uppercase tracking-[0.08em] text-text-muted">
        {heading}
      </h2>

      {channels.length > 0 ? (
        <ul className="flex flex-wrap gap-2.5">
          {channels.map((channel) => {
            const isExternalHttp = /^https?:\/\//i.test(channel.href);

            return (
              <li key={channel.platform}>
                <motion.a
                  href={channel.href}
                  target={isExternalHttp ? "_blank" : undefined}
                  rel={isExternalHttp ? "noopener noreferrer" : undefined}
                  aria-label={channel.ariaLabel ?? channel.label}
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : subtleButtonInteraction.whileHover
                  }
                  whileTap={
                    prefersReducedMotion
                      ? undefined
                      : subtleButtonInteraction.whileTap
                  }
                  transition={{ duration: 0.16, ease: MOTION_EASING }}
                  className="group inline-flex items-center gap-2 rounded-lg border border-border bg-bg-secondary px-3.5 py-2 text-sm font-medium text-text-secondary transition-[color,background-color,border-color] duration-150 hover:border-border-accent hover:bg-surface hover:text-text-primary focus-ring"
                >
                  <FooterChannelIcon platform={channel.platform} />
                  <span>{channel.label}</span>
                  {isExternalHttp && (
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0 opacity-65 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                      aria-hidden="true"
                    />
                  )}
                </motion.a>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="max-w-sm text-sm leading-[1.6] text-text-secondary">
          {unavailableNote}
        </p>
      )}

      <div>
        <motion.button
          type="button"
          onClick={(event) => openChat(event.currentTarget)}
          whileHover={
            prefersReducedMotion ? undefined : subtleButtonInteraction.whileHover
          }
          whileTap={
            prefersReducedMotion ? undefined : subtleButtonInteraction.whileTap
          }
          transition={{ duration: 0.16, ease: MOTION_EASING }}
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-bg-secondary px-3.5 py-2 text-xs font-medium text-text-secondary transition-[color,background-color,border-color] duration-150 hover:border-border-accent hover:bg-surface hover:text-text-primary focus-ring"
        >
          <MessageSquare
            className="h-3.5 w-3.5 shrink-0 text-accent-secondary"
            aria-hidden="true"
          />
          <span>{assistantButtonLabel}</span>
        </motion.button>
      </div>
    </div>
  );
}
