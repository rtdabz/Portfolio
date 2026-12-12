import {
  PageSkeleton,
  Skeleton,
  SkeletonLine as Line,
} from "@/components/ui/Skeleton";
import { Container } from "@/components/layout/container";
import { RICE_FEEDS_CASE_STUDY as study } from "@/data/rice-feeds-case-study";

function Panel({
  title,
  compact = false,
  children,
  className = "",
}: {
  title: string;
  compact?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-border bg-bg-secondary p-6 ${className}`}
    >
      <h2
        className={
          compact
            ? "text-sm font-semibold uppercase tracking-[0.08em]"
            : "text-base font-semibold tracking-[-0.015em] sm:text-lg"
        }
      >
        <Line>{title}</Line>
      </h2>
      {children}
    </div>
  );
}
function Note({
  title,
  detail,
  label,
}: {
  title: string;
  detail: string;
  label?: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-bg p-4">
      {label && (
        <p className="mb-1 text-xs font-semibold uppercase">
          <Line>{label}</Line>
        </p>
      )}
      <h3 className="text-sm font-semibold">
        <Line>{title}</Line>
      </h3>
      <p className="mt-1.5 text-xs leading-relaxed sm:text-[0.8125rem]">
        <Line>{detail}</Line>
      </p>
    </div>
  );
}
export default function CaseStudySkeleton() {
  return (
    <PageSkeleton
      label="project case study"
      className="flex flex-1 flex-col outline-none"
    >
      <div className="flex-1 pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24">
        <Container className="max-w-5xl">
          <div className="space-y-10 sm:space-y-12">
            <div className="space-y-6">
              <Skeleton className="h-7 w-32" />
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="pl-6 text-xs font-semibold uppercase tracking-[0.1em]">
                    <Line>Featured Case Study · {study.category}</Line>
                  </span>
                  <Skeleton className="h-[22px] w-24 rounded-full" />
                </div>
                <h1 className="text-[1.875rem] font-bold leading-[1.14] tracking-[-0.03em] sm:text-4xl lg:text-[2.75rem]">
                  <Line>{study.title}</Line>
                </h1>
                <p className="max-w-[65ch] leading-[1.68] sm:text-lg">
                  <Line>{study.subtitle}</Line>
                </p>
                <p className="text-sm font-medium">
                  <Line>Role: {study.role}</Line>
                </p>
              </div>
            </div>
            <figure className="rounded-2xl border border-border bg-surface p-3 sm:p-5">
              <div
                className="skeleton rounded-xl"
                style={{
                  aspectRatio: study.screenshot.width / study.screenshot.height,
                }}
              />
              <figcaption className="mt-3 text-xs leading-relaxed sm:text-[0.8125rem]">
                <Line>{study.screenshot.alt}.</Line>
              </figcaption>
            </figure>
            <div className="grid gap-6 md:grid-cols-2">
              {[study.overview, study.problem].map((text, index) => (
                <Panel
                  key={text}
                  compact
                  title={
                    index ? "2. Problem Being Addressed" : "1. Project Overview"
                  }
                >
                  <p className="mt-3 text-sm leading-[1.7] sm:text-[0.9375rem]">
                    <Line>{text}</Line>
                  </p>
                </Panel>
              ))}
            </div>
            <Panel
              title="3. Technologies &amp; Architecture"
              className="sm:p-7"
            >
              <p className="mt-2.5 max-w-[68ch] text-sm leading-[1.68]">
                <Line>{study.architecture.summary}</Line>
              </p>
              <div className="mt-5 grid gap-4 md:grid-cols-3">
                {study.architecture.layers.map((layer) => (
                  <Note
                    key={layer.label}
                    label={layer.label}
                    title={layer.stack}
                    detail={layer.purpose}
                  />
                ))}
              </div>
            </Panel>
            <div className="grid gap-6 lg:grid-cols-12">
              <Panel
                title="4. Personal Responsibilities"
                className="lg:col-span-5"
              >
                <ul className="mt-4 space-y-3 pl-4 text-sm leading-relaxed">
                  {study.responsibilities.map((item) => (
                    <li key={item}>
                      <Line>{item}</Line>
                    </li>
                  ))}
                </ul>
              </Panel>
              <Panel title="5. Important Features" className="lg:col-span-7">
                <div className="mt-4 space-y-3.5">
                  {study.features.map((feature) => (
                    <Note key={feature.title} {...feature} />
                  ))}
                </div>
              </Panel>
            </div>
            <Panel
              title="6. Interface &amp; Workflow Breakdown"
              className="sm:p-7"
            >
              <p className="mt-2.5 text-sm leading-[1.68]">
                <Line>{study.workflowSectionNote}</Line>
              </p>
              <div className="mt-5 grid gap-4 md:grid-cols-3">
                {study.annotations.map((note) => (
                  <Note
                    key={note.step}
                    label={note.step + "  " + note.area}
                    title={note.title}
                    detail={note.detail}
                  />
                ))}
              </div>
            </Panel>
            <div className="grid gap-6 md:grid-cols-12">
              <Panel
                title="7. Technical Challenges &amp; Solutions"
                className="md:col-span-8"
              >
                <div className="mt-4 space-y-4">
                  {study.challenges.map((item) => (
                    <Note
                      key={item.challenge}
                      title={item.challenge}
                      detail={item.approach}
                    />
                  ))}
                </div>
              </Panel>
              <Panel
                compact
                title="8. Current Status"
                className="flex flex-col md:col-span-4"
              >
                <Skeleton className="mt-2 h-6 w-24 rounded-full" />
                <p className="mt-3 mb-6 text-sm leading-relaxed">
                  <Line>{study.currentStatusNote}</Line>
                </p>
                <div className="mt-auto border-t border-border pt-4">
                  <Skeleton className="h-5 w-40" />
                </div>
              </Panel>
            </div>
          </div>
        </Container>
      </div>
    </PageSkeleton>
  );
}
