"use client";

import { ArrowUpRight, Calendar } from "lucide-react";
import { cn } from "@/lib/cn";
import type {
  ContributionLevel,
  GitHubContributionCalendar,
} from "@/types/github";

interface GitHubContributionGraphProps {
  contributions: GitHubContributionCalendar | null;
  notice: string | null;
  profileUrl: string;
}

const LEVEL_CLASSES: Record<ContributionLevel, string> = {
  0: "bg-surface-elevated/75 border-border/75",
  1: "bg-accent/25 border-accent/20",
  2: "bg-accent/45 border-accent/35",
  3: "bg-accent/70 border-accent/55",
  4: "bg-accent border-accent-secondary/75",
};

const contributionDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

function formatContributionDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }
  return contributionDateFormatter.format(parsed);
}

export function GitHubContributionGraph({
  contributions,
  notice,
  profileUrl,
}: GitHubContributionGraphProps) {
  return (
    <div className="rounded-2xl border border-border bg-bg p-5 [box-shadow:var(--shadow-card-inset)] sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Calendar
            className="h-4 w-4 shrink-0 text-accent-secondary"
            aria-hidden="true"
          />
          <h3 className="text-sm font-semibold tracking-[-0.01em] text-text-primary sm:text-base">
            Contribution Graph
          </h3>
        </div>

        {contributions && (
          <p className="font-mono text-xs text-text-secondary tabular-nums">
            {contributions.totalContributions.toLocaleString()} contributions (last year)
          </p>
        )}
      </div>

      {contributions && contributions.weeks.length > 0 ? (
        <div className="space-y-3">
          <div className="overflow-x-auto pb-1">
            <div
              role="region"
              aria-label={`GitHub contribution activity heatmap showing ${contributions.totalContributions.toLocaleString()} contributions over the last 52 weeks`}
              className="inline-flex min-w-full justify-between gap-1"
            >
              {contributions.weeks.map((week, weekIndex) => (
                <div key={weekIndex} className="flex flex-col gap-1">
                  {week.days.map((day) => {
                    const formattedDate = formatContributionDate(day.date);
                    const label = `${day.count} ${day.count === 1 ? "contribution" : "contributions"} on ${formattedDate}`;

                    return (
                      <span
                        key={day.date}
                        title={label}
                        aria-label={label}
                        className={cn(
                          "h-2.5 w-2.5 rounded-[3px] border transition-colors duration-150 sm:h-3 sm:w-3",
                          LEVEL_CLASSES[day.level],
                        )}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-border/70 pt-3 text-[0.6875rem] text-text-muted">
            <span>Last 52 weeks</span>

            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span>Less</span>
              {([0, 1, 2, 3, 4] as const).map((level) => (
                <span
                  key={level}
                  className={cn(
                    "h-2.5 w-2.5 rounded-[3px] border",
                    LEVEL_CLASSES[level],
                  )}
                />
              ))}
              <span>More</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-border/80 bg-bg-secondary p-4 sm:flex-row sm:items-center">
          <p className="text-xs leading-relaxed text-text-secondary sm:text-sm">
            {notice ||
              "Contribution graph data is currently unavailable from GitHub."}
          </p>

          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-text-primary transition-[color,background-color,border-color] duration-150 hover:border-border-accent hover:bg-surface-elevated focus-ring"
          >
            <span>View on GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      )}
    </div>
  );
}
