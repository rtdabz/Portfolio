import {
  INITIAL_SUGGESTED_QUESTIONS,
  UNKNOWN_FALLBACK_MESSAGE,
} from "@/data/chatbot-knowledge";
import { getConfiguredSocialLinks } from "@/data/social";
import { matchKnowledgeEntry } from "@/lib/chatbot/matching";
import type { SocialLink } from "@/types/portfolio";

export interface AssistantReplyPayload {
  content: string;
  followUps?: readonly string[];
  links?: readonly SocialLink[];
  offerInquiry?: boolean;
}

function buildContactResponse(): AssistantReplyPayload {
  const configuredLinks = getConfiguredSocialLinks();

  if (configuredLinks.length === 0) {
    return {
      content:
        "I can help you prepare a contact inquiry right here in this chat.\n\nDirect email and social links (Email, GitHub, and LinkedIn) are not configured on the site yet, so starting a guided inquiry below is the easiest way to prepare your message for Richie.",
      offerInquiry: true,
      followUps: [
        "What projects has Richie worked on?",
        "Who is Richie Dadubo?",
      ],
    };
  }

  const channelNames = configuredLinks.map((link) => link.label).join(", ");
  return {
    content: `You can reach Richie through his configured channels (${channelNames}) below, or I can guide you through preparing an inquiry right here.`,
    links: configuredLinks,
    offerInquiry: true,
    followUps: [
      "What projects has Richie worked on?",
      "What technologies does Richie use?",
    ],
  };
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
  };
}
