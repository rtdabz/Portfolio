"use client";

import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Code2,
  Globe,
  Mail,
  MessageSquare,
  Phone,
} from "lucide-react";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { MOTION_EASING } from "@/lib/animations";
import { cn } from "@/lib/cn";
import type { ChatMessageData, SocialLink } from "@/types/portfolio";

interface ChatMessageProps {
  message: ChatMessageData;
  showOfferAction?: boolean;
  onStartInquiry?: () => void;
}

function LinkIcon({ platform }: { platform: SocialLink["platform"] }) {
  const iconClass = "h-3.5 w-3.5 shrink-0";

  switch (platform) {
    case "github":
      return <Code2 className={iconClass} aria-hidden="true" />;
    case "linkedin":
      return <Briefcase className={iconClass} aria-hidden="true" />;
    case "email":
      return <Mail className={iconClass} aria-hidden="true" />;
    case "phone":
      return <Phone className={iconClass} aria-hidden="true" />;
    default:
      return <Globe className={iconClass} aria-hidden="true" />;
  }
}

export function ChatMessage({
  message,
  showOfferAction = false,
  onStartInquiry,
}: ChatMessageProps) {
  const prefersReducedMotion = useReducedMotionPreference();
  const isVisitor = message.sender === "visitor";
  const paragraphs = message.content.split("\n\n");

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: prefersReducedMotion ? 0.01 : 0.22,
        ease: MOTION_EASING,
      }}
      className={cn("flex flex-col", isVisitor ? "items-end" : "items-start")}
    >
      <div
        className={cn(
          "max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[0.8125rem] leading-[1.6] break-words sm:text-sm",
          isVisitor
            ? "rounded-br-sm border border-accent bg-accent text-on-accent [box-shadow:var(--shadow-accent-btn)]"
            : "rounded-bl-sm border border-border bg-surface text-text-secondary",
        )}
      >
        <div className="space-y-2">
          {paragraphs.map((paragraph, index) => (
            <p key={index} className="whitespace-pre-line">
              {paragraph}
            </p>
          ))}
        </div>

        {!isVisitor && message.links && message.links.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2 border-t border-border/80 pt-2.5">
            {message.links.map((link) => {
              const isHttp = /^https?:\/\//i.test(link.href);

              return (
                <a
                  key={`${link.platform}-${link.href}`}
                  href={link.href}
                  target={isHttp ? "_blank" : undefined}
                  rel={isHttp ? "noopener noreferrer" : undefined}
                  aria-label={link.ariaLabel ?? link.label}
                  className="inline-flex items-center gap-1.5 rounded-md border border-border bg-bg-secondary px-2.5 py-1 text-xs font-medium text-text-primary transition-[color,border-color,background-color] duration-150 hover:border-border-accent hover:bg-surface-elevated focus-ring"
                >
                  <LinkIcon platform={link.platform} />
                  <span>{link.label}</span>
                  {isHttp && (
                    <ArrowUpRight className="h-3 w-3 opacity-75" aria-hidden="true" />
                  )}
                </a>
              );
            })}
          </div>
        )}

        {!isVisitor && showOfferAction && onStartInquiry && (
          <div className="mt-3 border-t border-border/80 pt-2.5">
            <button
              type="button"
              onClick={onStartInquiry}
              className="group/offer inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-accent/55 bg-accent/15 px-3 py-1.5 text-xs font-semibold text-text-primary transition-[background-color,border-color] duration-150 hover:border-accent-secondary/80 hover:bg-accent/25 focus-ring"
            >
              <MessageSquare className="h-3.5 w-3.5 shrink-0 text-accent-secondary" aria-hidden="true" />
              <span>Start Contact Inquiry</span>
              <ArrowRight
                className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover/offer:translate-x-0.5 motion-reduce:group-hover/offer:translate-x-0"
                aria-hidden="true"
              />
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
