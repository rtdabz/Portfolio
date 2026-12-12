import {
  APPOINTMENT_SCHEDULING,
  INITIAL_SUGGESTED_QUESTIONS,
  UNKNOWN_FALLBACK_MESSAGE,
} from "@/data/chatbot-knowledge";
import { getContactChannels } from "@/data/contact";
import { RESUME_DATA } from "@/data/resume";
import { getConfiguredSocialLinks } from "@/data/social";
import { matchKnowledgeEntry } from "@/lib/chatbot/matching";
import type { SocialLink } from "@/types/portfolio";

export interface AssistantReplyPayload {
  content: string;
  followUps?: readonly string[];
  links?: readonly SocialLink[];
  offerInquiry?: boolean;
  offerAppointment?: boolean;
}

function buildContactResponse(): AssistantReplyPayload {
  const contactChannels = getContactChannels();
  const emailChannel = contactChannels.find(
    (channel) => channel.platform === "gmail",
  );
  const phoneNumber = RESUME_DATA.contact.phone.replace(/[^+\d]/g, "");

  const actionLinks: SocialLink[] = [];

  if (emailChannel) {
    actionLinks.push({
      platform: "email",
      label: "Send an Email",
      ariaLabel: emailChannel.ariaLabel,
      href: emailChannel.href,
    });
  }

  if (phoneNumber) {
    actionLinks.push({
      platform: "phone",
      label: `Call Richie (${phoneNumber})`,
      ariaLabel: `Call Richie Dadubo at ${phoneNumber}`,
      href: `tel:${phoneNumber}`,
    });
  }

  for (const link of getConfiguredSocialLinks()) {
    if (!actionLinks.some((existing) => existing.href === link.href)) {
      actionLinks.push(link);
    }
  }

  return {
    content: "Reach Richie directly or start an inquiry here. I’ll help you put together a message for him.",
    links: actionLinks,
    offerInquiry: true,
    offerAppointment: APPOINTMENT_SCHEDULING.enabled,
    followUps: [
      "What projects has Richie worked on?",
      "What technologies does Richie use?",
    ],
  };
}

const REDUCED_MOTION_REPLY_DELAY_MS = 0;
const BASE_REPLY_DELAY_MS = 100;
const MAX_REPLY_DELAY_MS = 250;

/**
 * Computes a natural, responsive typing duration scaled gently by reply length
 * without adding sluggish waits on longer messages.
 */
export function computeAssistantReplyDelayMs(
  content: string,
  prefersReducedMotion: boolean,
): number {
  if (prefersReducedMotion) {
    return REDUCED_MOTION_REPLY_DELAY_MS;
  }

  const normalizedLength = content.trim().length;
  const scaled = BASE_REPLY_DELAY_MS + Math.round(normalizedLength * 0.25);
  return Math.min(MAX_REPLY_DELAY_MS, Math.max(BASE_REPLY_DELAY_MS, scaled));
}

/**
 * Resolves a rule-based response for a visitor's message using the local
 * TypeScript portfolio knowledge base.
 */
export function getAssistantResponse(visitorMessage: string): AssistantReplyPayload {
  const { entry } = matchKnowledgeEntry(visitorMessage);

  if (!entry) {
    return {
      content: UNKNOWN_FALLBACK_MESSAGE,
      followUps: INITIAL_SUGGESTED_QUESTIONS.slice(0, 3),
    };
  }

  if (entry.includeConfiguredLinks) {
    return buildContactResponse();
  }

  return {
    content: entry.response,
    followUps: entry.followUps,
    offerInquiry: entry.offerInquiry,
    offerAppointment: entry.offerAppointment,
  };
}
