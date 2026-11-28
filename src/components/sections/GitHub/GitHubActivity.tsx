import { ArrowUpRight, Code2 } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/layout/section-header";
import { GitHubActivityDeferred } from "@/components/sections/GitHub/GitHubActivityDeferred";
import { GITHUB_SECTION_CONTENT } from "@/data/github";

const GITHUB_HEADING_ID = "github-activity-heading";

export function GitHubActivity() {
  return (
    <Section
      id="github"
      surface="secondary"
      bordered="top"
      spacing="default"
      aria-labelledby={GITHUB_HEADING_ID}
    >
      <Container>
        <div className="space-y-10 sm:space-y-12 lg:space-y-14">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              eyebrow={GITHUB_SECTION_CONTENT.eyebrow}
              heading={GITHUB_SECTION_CONTENT.heading}
              description={GITHUB_SECTION_CONTENT.description}
              headingId={GITHUB_HEADING_ID}
            />

            <a
              href={GITHUB_SECTION_CONTENT.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-lg border border-border bg-bg px-3.5 py-2 text-sm font-medium whitespace-nowrap text-text-secondary transition-[color,background-color,border-color] duration-150 hover:border-border-accent hover:bg-surface hover:text-text-primary focus-ring"
            >
              <Code2
                className="h-4 w-4 shrink-0 text-accent-secondary"
                aria-hidden="true"
              />
              <span>{GITHUB_SECTION_CONTENT.profileCtaLabel}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 shrink-0 opacity-70 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                aria-hidden="true"
              />
            </a>
          </div>

          <GitHubActivityDeferred
            profileUrl={GITHUB_SECTION_CONTENT.profileUrl}
            username={GITHUB_SECTION_CONTENT.username}
          />
        </div>
      </Container>
    </Section>
  );
}
