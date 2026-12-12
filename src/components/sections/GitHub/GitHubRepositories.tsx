"use client";

import { motion } from "motion/react";
import { ArrowUpRight, FolderGit2, GitFork, Star } from "lucide-react";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { MOTION_EASING } from "@/lib/animations";
import type { GitHubRepository } from "@/types/github";

interface GitHubRepositoriesProps {
  repositories: readonly GitHubRepository[];
}

const REPO_CONTRIBUTION_NOTES: Record<string, string> = {
  portfolio:
    "Designed and built this Next.js, TypeScript, and Tailwind CSS portfolio with AI appointment scheduling and GitHub integration.",
  "point-of-sale":
    "Built the React + TypeScript checkout terminal, inventory views, and sales tracking prototype.",
  "taskflow-ai-assitant":
    "Developed Laravel + Inertia.js React task workflows, role permissions, and Docker setup.",
  "facility-access":
    "Implemented PHP & MySQL room reservation tracking and conflict prevention logic.",
  bankingsystem:
    "Created the Java console banking application for account creation and balance-checked transactions.",
};

function formatRepoUpdatedDate(iso: string): string {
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

export function GitHubRepositories({ repositories }: GitHubRepositoriesProps) {
  const prefersReducedMotion = useReducedMotionPreference();

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <FolderGit2
          className="h-4 w-4 shrink-0 text-accent-secondary"
          aria-hidden="true"
        />
        <h3 className="text-sm font-semibold tracking-[-0.01em] text-text-primary sm:text-base">
          Recently Updated Repositories
        </h3>
      </div>

      {repositories.length === 0 ? (
        <div className="rounded-2xl border border-border bg-bg p-5 text-sm text-text-secondary">
          No public repositories found.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {repositories.map((repo) => (
            <motion.a
              key={repo.id}
              href={repo.htmlUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${repo.name} repository on GitHub`}
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : {
                      y: -2,
                      transition: { duration: 0.18, ease: MOTION_EASING },
                    }
              }
              className="group flex h-full flex-col justify-between gap-4 rounded-xl border border-border bg-bg p-4 [box-shadow:var(--shadow-card-inset)] transition-[color,background-color,border-color] duration-150 hover:border-border-accent hover:bg-surface/80 focus-ring sm:p-5"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="truncate text-sm font-semibold tracking-[-0.01em] text-text-primary group-hover:text-accent-secondary sm:text-[0.9375rem]">
                    {repo.name}
                  </h4>
                  <ArrowUpRight
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-text-muted transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-secondary motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                    aria-hidden="true"
                  />
                </div>

                {repo.description && (
                  <p className="line-clamp-2 text-xs leading-[1.6] text-text-secondary">
                    {repo.description}
                  </p>
                )}

                {REPO_CONTRIBUTION_NOTES[repo.name.toLowerCase()] && (
                  <p className="text-xs leading-[1.55] text-text-muted">
                    <span className="font-medium text-accent-secondary">Contribution: </span>
                    {REPO_CONTRIBUTION_NOTES[repo.name.toLowerCase()]}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 border-t border-border/70 pt-3 text-xs text-text-muted">
                <div className="flex items-center gap-3">
                  {repo.language && (
                    <span className="inline-flex items-center gap-1.5 font-medium text-text-secondary">
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-accent"
                      />
                      <span>{repo.language}</span>
                    </span>
                  )}

                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Star className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{repo.stargazersCount}</span>
                  </span>

                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <GitFork className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{repo.forksCount}</span>
                  </span>
                </div>

                <span className="text-[0.6875rem] tabular-nums">
                  {formatRepoUpdatedDate(repo.pushedAt)}
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      )}
    </div>
  );
}
