"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { AlertCircle, ArrowUpRight, RefreshCw } from "lucide-react";
import { GitHubCommits } from "@/components/sections/GitHub/GitHubCommits";
import { GitHubContributionGraph } from "@/components/sections/GitHub/GitHubContributionGraph";
import { GitHubRepositories } from "@/components/sections/GitHub/GitHubRepositories";
import { GitHubSkeleton } from "@/components/sections/GitHub/GitHubSkeleton";
import { buttonVariants } from "@/components/ui/button";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import {
  createFadeSlideUpVariants,
  reducedMotionVariants,
} from "@/lib/animations";
import type { GitHubActivityPayload } from "@/types/github";

interface GitHubActivityClientProps {
  profileUrl: string;
  username: string;
}

function formatResetTime(iso: string | null): string | null {
  if (!iso) {
    return null;
  }
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return null;
  }
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

export function GitHubActivityClient({
  profileUrl,
  username,
}: GitHubActivityClientProps) {
  const prefersReducedMotion = useReducedMotionPreference();
  const [data, setData] = useState<GitHubActivityPayload | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [requestError, setRequestError] = useState<string | null>(null);
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchActivity() {
      try {
        const response = await fetch("/api/github", {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        const payload = (await response.json()) as GitHubActivityPayload;
        if (!controller.signal.aborted) {
          setData(payload);
          setRequestError(null);
        }
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
        if (!controller.signal.aborted) {
          setRequestError(
            "Unable to load live GitHub activity right now. Please try again.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void fetchActivity();

    return () => controller.abort();
  }, [reloadTick]);

  const handleRetry = () => {
    setIsLoading(true);
    setRequestError(null);
    setReloadTick((prev) => prev + 1);
  };

  if (isLoading && !data) {
    return <GitHubSkeleton />;
  }

  if (
    requestError ||
    !data ||
    data.status === "error" ||
    data.status === "rate_limited"
  ) {
    const message =
      requestError ||
      data?.errorMessage ||
      "Unable to retrieve live GitHub activity right now.";
    const resetTime = formatResetTime(data?.rateLimitResetAt ?? null);

    return (
      <div
        role="alert"
        className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-bg p-6 [box-shadow:var(--shadow-card-inset)] sm:flex-row sm:items-center"
      >
        <div className="flex items-start gap-3">
          <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border-accent/50 bg-accent/10 text-accent-secondary">
            <AlertCircle className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="space-y-1">
            <p className="text-sm font-medium text-text-primary">{message}</p>
            {resetTime && (
              <p className="text-xs text-text-muted">
                GitHub rate limit resets around {resetTime}.
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleRetry}
            className={buttonVariants({
              variant: "secondary",
              size: "sm",
            })}
          >
            <RefreshCw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Retry</span>
          </button>

          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({
              variant: "outline",
              size: "sm",
            })}
          >
            <span>@{username}</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    );
  }

  const containerVariants = prefersReducedMotion
    ? reducedMotionVariants
    : createFadeSlideUpVariants({ distance: 12, duration: 0.45 });

  const stats = data.profile
    ? [
        { label: "Public Repositories", value: data.profile.publicRepos },
        { label: "Total Stars", value: data.profile.totalStars },
        { label: "Followers", value: data.profile.followers },
        { label: "Following", value: data.profile.following },
      ]
    : [];

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="space-y-6 lg:space-y-7"
    >
      {/* Public Profile Statistics */}
      {stats.length > 0 && (
        <dl className="grid grid-cols-2 overflow-hidden rounded-2xl border border-border bg-border gap-px sm:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col-reverse justify-end gap-1 bg-bg p-4 sm:px-6"
            >
              <dt className="text-xs font-medium text-text-muted">{stat.label}</dt>
              <dd className="text-2xl font-semibold tracking-tight text-text-primary tabular-nums">
                {stat.value.toLocaleString()}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {/* Contribution Graph */}
      <GitHubContributionGraph
        contributions={data.contributions}
        notice={data.contributionNotice}
        profileUrl={data.profile?.htmlUrl ?? profileUrl}
      />

      {/* Repositories & Recent Commits */}
      <details className="border-t border-border">
        <summary className="cursor-pointer rounded-sm py-5 font-medium hover:text-accent-secondary focus-ring">
          Repositories and recent commits
        </summary>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-7">
          <div className="lg:col-span-7">
            <GitHubRepositories repositories={data.repositories} />
          </div>
          <div className="lg:col-span-5">
            <GitHubCommits commits={data.commits} />
          </div>
        </div>
      </details>
    </motion.div>
  );
}
