export type ContributionLevel = 0 | 1 | 2 | 3 | 4;

export interface GitHubProfile {
  login: string;
  name: string;
  bio: string | null;
  htmlUrl: string;
  publicRepos: number;
  followers: number;
  following: number;
  totalStars: number;
  createdAt: string;
}

export interface GitHubRepository {
  id: number;
  name: string;
  fullName: string;
  description: string | null;
  htmlUrl: string;
  language: string | null;
  stargazersCount: number;
  forksCount: number;
  pushedAt: string;
}

export interface GitHubCommit {
  sha: string;
  shortSha: string;
  message: string;
  repositoryName: string;
  repositoryFullName: string;
  repositoryUrl: string;
  htmlUrl: string;
  committedAt: string;
}

export interface GitHubContributionDay {
  date: string;
  count: number;
  level: ContributionLevel;
}

export interface GitHubContributionWeek {
  days: readonly GitHubContributionDay[];
}

export interface GitHubContributionCalendar {
  totalContributions: number;
  weeks: readonly GitHubContributionWeek[];
}

export type GitHubActivityStatus = "ok" | "partial" | "rate_limited" | "error";

export interface GitHubActivityPayload {
  username: string;
  status: GitHubActivityStatus;
  profile: GitHubProfile | null;
  repositories: readonly GitHubRepository[];
  commits: readonly GitHubCommit[];
  contributions: GitHubContributionCalendar | null;
  contributionNotice: string | null;
  errorMessage: string | null;
  rateLimitResetAt: string | null;
  fetchedAt: string;
}
