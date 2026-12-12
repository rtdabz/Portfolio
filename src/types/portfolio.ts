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
  platform: "github" | "linkedin" | "x" | "email" | "phone" | "website";
}

export type ProjectCategory =
  | "Web Application"
  | "Desktop Application"
  | "Client Engagement"
  | "Console Application"
  | "AI / Personal Project"
  | "Academic Task Management"
  | "Mini-Capstone Project";

export type ProjectStatus = "In Development" | "Completed" | "Archived";

export type ProjectGroup = "current" | "previous";

export type ProjectVisualTheme =
  | "scheduling"
  | "desktop-ledger"
  | "records-system"
  | "voice-ai"
  | "task-kanban"
  | "retail-pos"
  | "facility-access"
  | "banking-console";

export interface ProjectImageItem {
  src: string;
  alt: string;
  fit?: "cover" | "contain";
  width?: number;
  height?: number;
  caption?: string;
}

export interface ProjectItem {
  selectedSummary?: string;
  slug: string;
  title: string;
  fullName?: string | null;
  description: string;
  technologies: readonly string[];
  category: ProjectCategory;
  tag?: string | null;
  status: ProjectStatus;
  group?: ProjectGroup;
  contribution?: string | null;
  visualTheme: ProjectVisualTheme;
  featured?: boolean;
  image?: ProjectImageItem | null;
  images?: readonly ProjectImageItem[];
  liveUrl?: string | null;
  repoUrl?: string | null;
  repoVisibility?: "public" | "private";
  redirectUrl?: string | null;
  caseStudyHref?: string | null;
}

export type SkillCategoryId =
  | "development"
  | "design"
  | "tools"
  | "ai-development"
  | "systems"
  | "networking"
  | "infrastructure"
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
  | "figma"
  | "git"
  | "github"
  | "replit";

export interface SkillEntry {
  name: string;
  detail?: string;
  logo?: SkillLogoKey;
}

export interface SkillCategoryItem {
  id: SkillCategoryId;
  title: string;
  description: string;
  tier: "primary" | "secondary";
  projectsUsedIn?: readonly string[];
  skills: readonly SkillEntry[];
}

export type LearningThemeIconKey = "software" | "systems" | "design";

export type JourneyMilestoneGroupId = "client" | "projects";

export type JourneyMilestoneIconKey =
  | "client"
  | "scheduling"
  | "pos"
  | "records"
  | "ai"
  | "project";

export interface ContributionEntry {
  id: string;
  title: string;
  projectName: string;
  context: string;
  contribution: string;
  status: ProjectStatus;
  date?: string;
  description: string;
  technologies: readonly string[];
  screenshot?: ProjectImageItem | null;
  highlighted?: boolean;
}

export interface JourneyMilestone {
  id: string;
  group: JourneyMilestoneGroupId;
  groupLabel: string;
  icon: JourneyMilestoneIconKey;
  title: string;
  subtitle?: string;
  category: string;
  role: string;
  date: string;
  status: string;
  description: string;
  contributionsHeading?: string;
  contributions: readonly string[];
  technologies: readonly string[];
  environment?: string;
  client?: string;
  screenshot?: ProjectImageItem | null;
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
  | "collecting_phone"
  | "collecting_inquiry_type"
  | "collecting_subject"
  | "collecting_purpose"
  | "collecting_message"
  | "reviewing"
  | "sent"
  | "appointment_pending"
  | "appointment_declined"
  | "appointment_cancelled"
  | "scheduling_mode"
  | "scheduling_platform"
  | "scheduling_slot"
  | "scheduling_location"
  | "scheduling_location_confirm"
  | "scheduling_review"
  | "appointment_confirmed"
  | "rescheduling_slot"
  | "cancelling_confirm";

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

export interface ChatMessageData {
  id: string;
  sender: ChatSender;
  content: string;
  followUps?: readonly string[];
  links?: readonly SocialLink[];
  offerInquiry?: boolean;
  offerAppointment?: boolean;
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
  offerAppointment?: boolean;
}
