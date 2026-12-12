"use client";

import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Calendar,
  Code2,
  Globe,
  Mail,
  MessageSquare,
  Phone,
} from "lucide-react";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { APPOINTMENT_SCHEDULING } from "@/data/chatbot-knowledge";
import { MOTION_EASING } from "@/lib/animations";
import { cn } from "@/lib/cn";
import type { ChatMessageData, SocialLink } from "@/types/portfolio";

interface ChatMessageProps {
  message: ChatMessageData;
  showOfferAction?: boolean;
  onStartInquiry?: () => void;
  showAppointmentOfferAction?: boolean;
  onStartAppointment?: () => void;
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
  showAppointmentOfferAction = false,
  onStartAppointment,
}: ChatMessageProps) {
  const prefersReducedMotion = useReducedMotionPreference();
  const isVisitor = message.sender === "visitor";
  const paragraphs = message.content.split("\n\n");

  return (
    <motion.div
      data-chat-message={message.sender}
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
          "max-w-[94%] rounded-2xl px-3.5 py-3 text-sm leading-[1.65] [overflow-wrap:anywhere]",
          isVisitor
            ? "rounded-br-sm border border-border bg-surface-elevated text-text-primary"
            : "rounded-bl-sm border border-border bg-surface text-text-primary",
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

        {!isVisitor &&
          ((showOfferAction && onStartInquiry) ||
            (showAppointmentOfferAction && onStartAppointment)) && (
            <div className="mt-3 flex flex-wrap gap-2 border-t border-border/80 pt-2.5">
              {showOfferAction && onStartInquiry && (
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
              )}

              {showAppointmentOfferAction && onStartAppointment && (
                <button
                  type="button"
                  disabled={!APPOINTMENT_SCHEDULING.enabled}
                  title={
                    !APPOINTMENT_SCHEDULING.enabled
                      ? APPOINTMENT_SCHEDULING.notice
                      : undefined
                  }
                  onClick={onStartAppointment}
                  className="group/appt inline-flex cursor-pointer flex-wrap items-center gap-1.5 rounded-lg border border-action bg-action px-3 py-1.5 text-xs font-semibold text-on-accent [box-shadow:var(--shadow-accent-btn)] transition-[background-color,border-color] duration-150 enabled:hover:bg-action-hover focus-ring disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Schedule a Meeting</span>
                  {APPOINTMENT_SCHEDULING.enabled ? (
                    <ArrowRight
                      className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover/appt:translate-x-0.5 motion-reduce:group-hover/appt:translate-x-0"
                      aria-hidden="true"
                    />
                  ) : (
                    <span className="rounded border border-current/30 px-1.5 py-0.5 text-[0.625rem]">
                      {APPOINTMENT_SCHEDULING.status}
                    </span>
                  )}
                </button>
              )}
            </div>
          )}
      </div>
      {message.sentAt && (
        <time className="mt-1 px-1 text-[11px] text-text-muted" dateTime={new Date(message.sentAt).toISOString()}>
          {new Date(message.sentAt).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}
        </time>
      )}
    </motion.div>
  );
}
