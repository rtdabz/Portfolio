"use client";

import { ArrowUpRight, GitCommitHorizontal } from "lucide-react";
import type { GitHubCommit } from "@/types/github";

interface GitHubCommitsProps {
  commits: readonly GitHubCommit[];
}

function formatCommitDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return iso;
  }
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function GitHubCommits({ commits }: GitHubCommitsProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <GitCommitHorizontal
          className="h-4 w-4 shrink-0 text-accent-secondary"
          aria-hidden="true"
        />
        <h3 className="text-sm font-semibold tracking-[-0.01em] text-text-primary sm:text-base">
          Recent Commits
        </h3>
      </div>

      {commits.length === 0 ? (
        <div className="rounded-2xl border border-border bg-bg p-5 text-sm text-text-secondary">
          No recent public commits found.
        </div>
      ) : (
        <div className="rounded-2xl border border-border bg-bg p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] sm:p-5">
          <ul className="divide-y divide-border/70">
            {commits.map((commit) => (
              <li key={commit.sha} className="py-3 first:pt-0 last:pb-0">
                <a
                  href={commit.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View commit ${commit.shortSha} in ${commit.repositoryName} on GitHub`}
                  className="group block rounded-lg px-2 py-1.5 transition-colors duration-150 hover:bg-surface/80 focus-ring"
                >
                  <div className="flex items-start justify-between gap-2.5">
                    <p className="line-clamp-2 text-xs font-medium leading-relaxed text-text-primary group-hover:text-accent-secondary sm:text-[0.8125rem]">
                      {commit.message}
                    </p>
                    <ArrowUpRight
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-text-muted transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-secondary motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.6875rem] text-text-muted">
                    <span className="font-medium text-text-secondary">
                      {commit.repositoryName}
                    </span>
                    <span aria-hidden="true">&middot;</span>
                    <span className="font-mono">{commit.shortSha}</span>
                    <span aria-hidden="true">&middot;</span>
                    <time dateTime={commit.committedAt}>
                      {formatCommitDate(commit.committedAt)}
                    </time>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
