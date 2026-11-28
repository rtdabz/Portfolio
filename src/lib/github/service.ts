import type {
  ContributionLevel,
  GitHubActivityPayload,
  GitHubCommit,
  GitHubContributionCalendar,
  GitHubProfile,
  GitHubRepository,
} from "@/types/github";

const GITHUB_REST_BASE = "https://api.github.com";
const GITHUB_GRAPHQL_ENDPOINT = "https://api.github.com/graphql";
const DEFAULT_USERNAME = "rtdabz";
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_FALLBACK_COOLDOWN_MS = 60 * 1000;
const REQUEST_TIMEOUT_MS = 8000;

interface CacheRecord {
  payload: GitHubActivityPayload;
  expiresAt: number;
}

const activityCache = new Map<string, CacheRecord>();
const inFlightRequests = new Map<string, Promise<GitHubActivityPayload>>();

interface RawGitHubUser {
  login: string;
  name: string | null;
  bio: string | null;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

interface RawGitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  fork: boolean;
}

interface RawGitHubCommit {
  sha: string;
  html_url: string;
  commit: {
    message: string;
    author: {
      date?: string;
    } | null;
    committer: {
      date?: string;
    } | null;
  };
}

type GraphQLLevel =
  | "NONE"
  | "FIRST_QUARTILE"
  | "SECOND_QUARTILE"
  | "THIRD_QUARTILE"
  | "FOURTH_QUARTILE";

interface RawGraphQLResponse {
  data?: {
    user?: {
      contributionsCollection?: {
        contributionCalendar?: {
          totalContributions: number;
          weeks: {
            contributionDays: {
              date: string;
              contributionCount: number;
              contributionLevel: GraphQLLevel;
            }[];
          }[];
        };
      };
    } | null;
  };
  errors?: { message: string }[];
}

class GitHubRateLimitError extends Error {
  resetAt: string | null;

  constructor(message: string, resetAt: string | null) {
    super(message);
    this.name = "GitHubRateLimitError";
    this.resetAt = resetAt;
  }
}

function mapContributionLevel(level: GraphQLLevel): ContributionLevel {
  switch (level) {
    case "FIRST_QUARTILE":
      return 1;
    case "SECOND_QUARTILE":
      return 2;
    case "THIRD_QUARTILE":
      return 3;
    case "FOURTH_QUARTILE":
      return 4;
    default:
      return 0;
  }
}

function buildHeaders(token: string | undefined): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "Richie-Dadubo-Portfolio",
    "X-GitHub-Api-Version": "2022-11-28",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
}

function parseRateLimitReset(headers: Headers): string | null {
  const rawReset = headers.get("x-ratelimit-reset");
  if (!rawReset) {
    return null;
  }
  const epochSeconds = Number(rawReset);
  if (!Number.isFinite(epochSeconds) || epochSeconds <= 0) {
    return null;
  }
  return new Date(epochSeconds * 1000).toISOString();
}

function checkRateLimitResponse(res: Response): void {
  if (res.status === 429) {
    throw new GitHubRateLimitError(
      "GitHub API rate limit reached. Please try again shortly.",
      parseRateLimitReset(res.headers),
    );
  }

  if (
    res.status === 403 &&
    res.headers.get("x-ratelimit-remaining") === "0"
  ) {
    throw new GitHubRateLimitError(
      "GitHub API rate limit exceeded. Showing cached or fallback state until reset.",
      parseRateLimitReset(res.headers),
    );
  }
}

async function fetchJson<T>(url: string, init: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...init,
    cache: "no-store",
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  checkRateLimitResponse(res);

  if (!res.ok) {
    throw new Error(`GitHub API request failed with status ${res.status}`);
  }

  return (await res.json()) as T;
}

async function fetchContributionsGraphQL(
  username: string,
  token: string,
): Promise<{
  calendar: GitHubContributionCalendar | null;
  notice: string | null;
}> {
  const query = `
    query GitHubContributions($login: String!) {
      user(login: $login) {
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
        }
      }
    }
  `;

  try {
    const res = await fetch(GITHUB_GRAPHQL_ENDPOINT, {
      method: "POST",
      cache: "no-store",
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      headers: {
        ...buildHeaders(token),
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query,
        variables: { login: username },
      }),
    });

    checkRateLimitResponse(res);

    if (res.status === 401) {
      return {
        calendar: null,
        notice:
          "Contribution graph could not be authenticated. Verify GITHUB_TOKEN in .env.local.",
      };
    }

    if (!res.ok) {
      return {
        calendar: null,
        notice: "Contribution calendar is temporarily unavailable from GitHub.",
      };
    }

    const payload = (await res.json()) as RawGraphQLResponse;
    const rawCalendar =
      payload.data?.user?.contributionsCollection?.contributionCalendar;

    if (!rawCalendar || (payload.errors && payload.errors.length > 0)) {
      return {
        calendar: null,
        notice: "Contribution calendar is temporarily unavailable from GitHub.",
      };
    }

    return {
      calendar: {
        totalContributions: rawCalendar.totalContributions,
        weeks: rawCalendar.weeks.map((week) => ({
          days: week.contributionDays.map((day) => ({
            date: day.date,
            count: day.contributionCount,
            level: mapContributionLevel(day.contributionLevel),
          })),
        })),
      },
      notice: null,
    };
  } catch (error) {
    if (error instanceof GitHubRateLimitError) {
      throw error;
    }
    return {
      calendar: null,
      notice: "Contribution calendar could not be loaded right now.",
    };
  }
}

async function fetchFreshGitHubActivity(
  username: string,
  token: string | undefined,
): Promise<GitHubActivityPayload> {
  const headers = buildHeaders(token);
  const nowIso = new Date().toISOString();

  const [rawUser, rawRepos] = await Promise.all([
    fetchJson<RawGitHubUser>(
      `${GITHUB_REST_BASE}/users/${encodeURIComponent(username)}`,
      { headers },
    ),
    fetchJson<RawGitHubRepo[]>(
      `${GITHUB_REST_BASE}/users/${encodeURIComponent(username)}/repos?type=owner&sort=pushed&direction=desc&per_page=100`,
      { headers },
    ),
  ]);

  const ownedRepos = rawRepos.filter((repo) => !repo.fork);
  const totalStars = ownedRepos.reduce(
    (sum, repo) => sum + (repo.stargazers_count || 0),
    0,
  );

  const recentRepositories: GitHubRepository[] = ownedRepos
    .slice(0, 4)
    .map((repo) => ({
      id: repo.id,
      name: repo.name,
      fullName: repo.full_name,
      description: repo.description,
      htmlUrl: repo.html_url,
      language: repo.language,
      stargazersCount: repo.stargazers_count,
      forksCount: repo.forks_count,
      pushedAt: repo.pushed_at,
    }));

  const profile: GitHubProfile = {
    login: rawUser.login,
    name: rawUser.name?.trim() || rawUser.login,
    bio: rawUser.bio,
    htmlUrl: rawUser.html_url,
    publicRepos: rawUser.public_repos,
    followers: rawUser.followers,
    following: rawUser.following,
    totalStars,
    createdAt: rawUser.created_at,
  };

  // Fetch recent commits across top 4 recently pushed repositories
  const commitResults = await Promise.allSettled(
    recentRepositories.map(async (repo) => {
      const commits = await fetchJson<RawGitHubCommit[]>(
        `${GITHUB_REST_BASE}/repos/${repo.fullName}/commits?per_page=4`,
        { headers },
      );

      return commits.map<GitHubCommit>((commit) => ({
        sha: commit.sha,
        shortSha: commit.sha.slice(0, 7),
        message: commit.commit.message.split("\n")[0]?.trim() || "Commit",
        repositoryName: repo.name,
        repositoryFullName: repo.fullName,
        repositoryUrl: repo.htmlUrl,
        htmlUrl: commit.html_url,
        committedAt:
          commit.commit.author?.date ||
          commit.commit.committer?.date ||
          repo.pushedAt,
      }));
    }),
  );

  for (const res of commitResults) {
    if (res.status === "rejected" && res.reason instanceof GitHubRateLimitError) {
      throw res.reason;
    }
  }

  const seenShas = new Set<string>();
  const recentCommits = commitResults
    .flatMap((result) => (result.status === "fulfilled" ? result.value : []))
    .filter((commit) => {
      if (seenShas.has(commit.sha)) {
        return false;
      }
      seenShas.add(commit.sha);
      return true;
    })
    .sort(
      (a, b) =>
        new Date(b.committedAt).getTime() - new Date(a.committedAt).getTime(),
    )
    .slice(0, 5);

  let contributions: GitHubContributionCalendar | null = null;
  let contributionNotice: string | null = null;

  if (token) {
    const graphResult = await fetchContributionsGraphQL(username, token);
    contributions = graphResult.calendar;
    contributionNotice = graphResult.notice;
  } else {
    contributionNotice =
      "Set GITHUB_TOKEN in .env.local to load the 52-week contribution graph via GitHub GraphQL.";
  }

  return {
    username,
    status: contributions ? "ok" : "partial",
    profile,
    repositories: recentRepositories,
    commits: recentCommits,
    contributions,
    contributionNotice,
    errorMessage: null,
    rateLimitResetAt: null,
    fetchedAt: nowIso,
  };
}

/**
 * Fetches public GitHub profile, recent repositories, commits, and (when authenticated)
 * GraphQL contribution data with server-side caching, request deduplication,
 * and rate-limit fallback protection.
 */
export async function getGitHubActivity(): Promise<GitHubActivityPayload> {
  const username =
    process.env.GITHUB_USERNAME?.trim() || DEFAULT_USERNAME;
  const token = process.env.GITHUB_TOKEN?.trim() || undefined;
  const cacheKey = `${username}:${token ? "auth" : "anon"}`;

  const cached = activityCache.get(cacheKey);
  const now = Date.now();

  if (cached && cached.expiresAt > now) {
    return cached.payload;
  }

  const existingPromise = inFlightRequests.get(cacheKey);
  if (existingPromise) {
    return existingPromise;
  }

  const fetchPromise = (async (): Promise<GitHubActivityPayload> => {
    try {
      const fresh = await fetchFreshGitHubActivity(username, token);
      activityCache.set(cacheKey, {
        payload: fresh,
        expiresAt: Date.now() + CACHE_TTL_MS,
      });
      return fresh;
    } catch (error) {
      // Serve slightly stale cached payload if available when GitHub hits limits/errors
      if (cached && cached.payload.profile) {
        return cached.payload;
      }

      const nowIso = new Date().toISOString();

      if (error instanceof GitHubRateLimitError) {
        const resetMs = error.resetAt ? Date.parse(error.resetAt) : NaN;
        const cooldownUntil =
          Number.isFinite(resetMs) && resetMs > Date.now()
            ? Math.min(resetMs, Date.now() + CACHE_TTL_MS)
            : Date.now() + RATE_LIMIT_FALLBACK_COOLDOWN_MS;

        const rateLimitedPayload: GitHubActivityPayload = {
          username,
          status: "rate_limited",
          profile: null,
          repositories: [],
          commits: [],
          contributions: null,
          contributionNotice: null,
          errorMessage: error.message,
          rateLimitResetAt: error.resetAt,
          fetchedAt: nowIso,
        };

        activityCache.set(cacheKey, {
          payload: rateLimitedPayload,
          expiresAt: cooldownUntil,
        });

        return rateLimitedPayload;
      }

      return {
        username,
        status: "error",
        profile: null,
        repositories: [],
        commits: [],
        contributions: null,
        contributionNotice: null,
        errorMessage:
          "Unable to reach GitHub right now. Please try again in a moment.",
        rateLimitResetAt: null,
        fetchedAt: nowIso,
      };
    } finally {
      inFlightRequests.delete(cacheKey);
    }
  })();

  inFlightRequests.set(cacheKey, fetchPromise);
  return fetchPromise;
}
