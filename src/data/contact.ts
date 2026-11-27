import { getConfiguredSocialLinks } from "@/data/social";
import type { SocialLink } from "@/types/portfolio";

export interface ContactSectionData {
  eyebrow: string;
  heading: string;
  description: string;
  chatButtonLabel: string;
  assistantTitle: string;
  assistantNote: string;
  channelsHeading: string;
  unavailableChannelsNote: string;
}

export const CONTACT_CONTENT: ContactSectionData = {
  eyebrow: "GET IN TOUCH",
  heading: "Let's start a conversation.",
  description:
    "Have a question, a project idea, or an opportunity to collaborate? Start a conversation with Richie's Assistant or reach me through my available contact channels.",
  chatButtonLabel: "Chat with Me",
  assistantTitle: "Richie's Assistant",
  assistantNote:
    "Ask about my background, ongoing projects, technical toolkit, or available channels directly inside the portfolio guide.",
  channelsHeading: "Available Channels",
  unavailableChannelsNote:
    "Direct email and social profile links will appear here once configured.",
};

export function getContactChannels(): SocialLink[] {
  return getConfiguredSocialLinks();
}
