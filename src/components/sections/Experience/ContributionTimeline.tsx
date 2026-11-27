import { ContributionItem } from "@/components/sections/Experience/ContributionItem";
import type { ContributionEntry } from "@/types/portfolio";

interface ContributionTimelineProps {
  entries: readonly ContributionEntry[];
}

export function ContributionTimeline({ entries }: ContributionTimelineProps) {
  return (
    <div className="relative">
      {/* Vertical timeline spine */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-7 bottom-7 left-[7.5px] w-px bg-gradient-to-b from-accent/65 via-border to-border/30 sm:left-[9.5px]"
      />

      <ol className="space-y-5 sm:space-y-6">
        {entries.map((entry, index) => (
          <ContributionItem key={entry.id} entry={entry} index={index} />
        ))}
      </ol>
    </div>
  );
}
