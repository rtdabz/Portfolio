export type ContactChannelPlatform =
  | "gmail"
  | "linkedin"
  | "facebook"
  | "whatsapp";

export interface ContactChannelLink {
  platform: ContactChannelPlatform;
  label: string;
  ariaLabel: string;
  href: string;
  external: boolean;
}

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

export const CONTACT_CHANNELS: readonly ContactChannelLink[] = [
  {
    platform: "gmail",
    label: "Gmail",
    ariaLabel: "Send an email to Richie Dadubo via Gmail",
    href: "mailto:daduborichie.13@gmail.com",
    external: false,
  },
  {
    platform: "linkedin",
    label: "LinkedIn",
    ariaLabel: "Visit Richie Dadubo on LinkedIn",
    href: "https://www.linkedin.com/in/richie-dadubo-78818b400/",
    external: true,
  },
  {
    platform: "facebook",
    label: "Facebook",
    ariaLabel: "Visit Richie Dadubo on Facebook",
    href: "https://web.facebook.com/Mr.chieps",
    external: true,
  },
  {
    platform: "whatsapp",
    label: "WhatsApp",
    ariaLabel: "Chat with Richie Dadubo on WhatsApp",
    href: "https://wa.me/639851893711",
    external: true,
  },
] as const;

export function getContactChannels(): readonly ContactChannelLink[] {
  return CONTACT_CHANNELS;
}
