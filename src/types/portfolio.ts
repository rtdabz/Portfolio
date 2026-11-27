export type SectionId =
  | "home"
  | "about"
  | "projects"
  | "skills"
  | "experience"
  | "contact";

export interface SiteMetadata {
  name: string;
  role: string;
  title: string;
  description: string;
  locale: string;
}

export interface BrandIdentity {
  name: string;
  role: string;
  href: string;
}

export interface NavigationItem {
  id: SectionId;
  label: string;
  href: string;
  external?: boolean;
}

export interface ResumeConfig {
  label: string;
  href: string | null;
  downloadName?: string;
  unavailableMessage: string;
}

export interface SocialLink {
  label: string;
  href: string;
  ariaLabel?: string;
  platform: "github" | "linkedin" | "x" | "email" | "website";
}

export type ProjectCategory =
  | "Web Application"
  | "Desktop Application"
  | "AI / Personal Project";

export type ProjectStatus = "In Development" | "Completed" | "Archived";

export type ProjectVisualTheme =
  | "scheduling"
  | "desktop-ledger"
  | "records-system"
  | "voice-ai";

export interface ProjectItem {
  slug: string;
  title: string;
  fullName?: string | null;
  description: string;
  technologies: readonly string[];
  category: ProjectCategory;
  status: ProjectStatus;
  contribution: string;
  visualTheme: ProjectVisualTheme;
  featured?: boolean;
  image?: {
    src: string;
    alt: string;
  } | null;
  liveUrl?: string | null;
  repoUrl?: string | null;
  redirectUrl?: string | null;
}

export type SkillCategoryId =
  | "frontend"
  | "backend"
  | "systems"
  | "networking"
  | "design-tools";

export type SkillLogoKey =
  | "html"
  | "css"
  | "javascript"
  | "typescript"
  | "react"
  | "nextjs"
  | "tailwind"
  | "laravel"
  | "windows"
  | "figma";

export interface SkillEntry {
  name: string;
  logo?: SkillLogoKey;
}

export interface SkillCategoryItem {
  id: SkillCategoryId;
  title: string;
  description: string;
  tier: "primary" | "secondary";
  skills: readonly SkillEntry[];
}

export type LearningThemeIconKey = "software" | "systems" | "design";

export interface ContributionEntry {
  id: string;
  title: string;
  projectName: string;
  context: string;
  contribution: string;
  status: ProjectStatus;
  description: string;
  technologies: readonly string[];
  highlighted?: boolean;
}

export interface LearningThemeItem {
  id: LearningThemeIconKey;
  title: string;
  description: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  summary: string;
}

export type ChatSender = "visitor" | "assistant";

export type ContactFlowStep =
  | "idle"
  | "collecting_name"
  | "collecting_email"
  | "collecting_inquiry_type"
  | "collecting_subject"
  | "collecting_message"
  | "reviewing"
  | "ready_to_send";

export type InquiryTypeOption =
  | "Project Collaboration"
  | "Job Opportunity"
  | "Freelance Work"
  | "General Inquiry"
  | "Other";

export interface ContactInquiryDraft {
  fullName: string;
  email: string;
  inquiryType: InquiryTypeOption | "";
  subject: string;
  message: string;
}

export interface ContactInquiryPayload {
  fullName: string;
  email: string;
  inquiryType: InquiryTypeOption;
  subject?: string;
  message: string;
  preparedAt: string;
}

export interface InquirySubmissionResult {
  delivered: boolean;
  status: "not_configured" | "sent" | "error";
  payload: ContactInquiryPayload;
  mailtoHref: string | null;
  summaryText: string;
}

export interface ChatMessageData {
  id: string;
  sender: ChatSender;
  content: string;
  followUps?: readonly string[];
  links?: readonly SocialLink[];
  offerInquiry?: boolean;
}

export interface ChatbotKeywordWeight {
  term: string;
  weight: number;
}

export interface ChatbotKnowledgeEntry {
  id: string;
  priority: number;
  minimumScore?: number;
  exactPhrases: readonly string[];
  keywords: readonly ChatbotKeywordWeight[];
  response: string;
  followUps?: readonly string[];
  includeConfiguredLinks?: boolean;
  offerInquiry?: boolean;
}
