import { SkeletonImage } from "@/components/ui/SkeletonImage";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Cpu, Layers, Wrench } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { MotionReveal } from "@/components/ui/motion";
import { RICE_FEEDS_CASE_STUDY } from "@/data/rice-feeds-case-study";

export function RiceFeedsCaseStudy() {
  const study = RICE_FEEDS_CASE_STUDY;

  return (
    <Section
      spacing="none"
      aria-labelledby="case-study-heading"
      className="flex-1 pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24"
    >
      <Container className="max-w-5xl">
        <div className="space-y-10 sm:space-y-12">
          {/* Back Navigation & Title */}
          <div className="space-y-6">
            <div>
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 rounded-md py-1 text-sm font-medium text-text-secondary transition-colors duration-150 hover:text-text-primary focus-ring"
              >
                <ArrowLeft
                  className="h-4 w-4 shrink-0 text-accent-secondary transition-transform duration-200 group-hover:-translate-x-1 motion-reduce:group-hover:translate-x-0"
                  aria-hidden="true"
                />
                <span>Back to Projects</span>
              </Link>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-accent-secondary">
                  <span className="h-px w-5 bg-accent" aria-hidden="true" />
                  <span>Featured Case Study · {study.category}</span>
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs font-medium text-text-secondary">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  <span>{study.status}</span>
                </span>
              </div>

              <h1
                id="case-study-heading"
                className="text-[1.875rem] font-bold leading-[1.14] tracking-[-0.03em] text-text-primary sm:text-4xl lg:text-[2.75rem]"
              >
                {study.title}
              </h1>

              <p className="max-w-[65ch] text-base leading-[1.68] text-text-secondary sm:text-lg">
                {study.subtitle}
              </p>

              <p className="text-sm font-medium text-accent-secondary">
                Role: {study.role}
              </p>
            </div>
          </div>

          {/* Primary Screenshot Showcase */}
          <MotionReveal distance={12}>
            <figure className="overflow-hidden rounded-2xl border border-border border-t-border-accent/60 bg-surface p-3 [box-shadow:var(--shadow-card-accent-inset)] sm:p-5">
              <div className="overflow-hidden rounded-xl border border-border bg-bg">
                <SkeletonImage
                  src={study.screenshot.src}
                  alt={study.screenshot.alt}
                  width={study.screenshot.width}
                  height={study.screenshot.height}
                  priority
                  sizes="(min-width: 1024px) 960px, 95vw"
                  className="h-auto w-full object-contain"
                />
              </div>
              <figcaption className="mt-3 text-xs leading-relaxed text-text-muted sm:text-[0.8125rem]">
                {study.screenshot.alt}.
              </figcaption>
            </figure>
          </MotionReveal>

          {/* 1. Overview & 2. Problem */}
          <MotionReveal distance={12} className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <article className="rounded-2xl border border-border bg-bg-secondary p-6 [box-shadow:var(--shadow-card-inset)]">
              <h2 className="text-sm font-semibold uppercase tracking-[0.08em] text-accent-secondary">
                1. Project Overview
              </h2>
              <p className="mt-3 text-sm leading-[1.7] text-text-secondary sm:text-[0.9375rem]">
                {study.overview}
              </p>
            </article>

            <article className="rounded-2xl border border-border bg-bg-secondary p-6 [box-shadow:var(--shadow-card-inset)]">
              <h2 className="text-sm font-semibold uppercase tracking-[0.08em] text-accent-secondary">
                2. Problem Being Addressed
              </h2>
              <p className="mt-3 text-sm leading-[1.7] text-text-secondary sm:text-[0.9375rem]">
                {study.problem}
              </p>
            </article>
          </MotionReveal>

          {/* 3. Technologies & Architecture */}
          <MotionReveal distance={12} className="rounded-2xl border border-border bg-surface p-6 sm:p-7">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-accent-secondary" aria-hidden="true" />
              <h2 className="text-base font-semibold tracking-[-0.015em] text-text-primary sm:text-lg">
                3. Technologies &amp; Architecture
              </h2>
            </div>
            <p className="mt-2.5 max-w-[68ch] text-sm leading-[1.68] text-text-secondary">
              {study.architecture.summary}
            </p>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              {study.architecture.layers.map((layer) => (
                <div
                  key={layer.label}
                  className="rounded-xl border border-border bg-bg p-4"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.07em] text-accent-secondary">
                    {layer.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-text-primary">
                    {layer.stack}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-text-secondary sm:text-[0.8125rem]">
                    {layer.purpose}
                  </p>
                </div>
              ))}
            </div>
          </MotionReveal>

          {/* 4. Personal Responsibilities & 5. Important Features */}
          <MotionReveal distance={12} className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <article className="rounded-2xl border border-border bg-bg-secondary p-6 lg:col-span-5">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-accent-secondary" aria-hidden="true" />
                <h2 className="text-base font-semibold tracking-[-0.015em] text-text-primary sm:text-lg">
                  4. Personal Responsibilities
                </h2>
              </div>
              <ul className="mt-4 space-y-3">
                {study.responsibilities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-text-secondary"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-2xl border border-border bg-bg-secondary p-6 lg:col-span-7">
              <div className="flex items-center gap-2">
                <Cpu className="h-4 w-4 text-accent-secondary" aria-hidden="true" />
                <h2 className="text-base font-semibold tracking-[-0.015em] text-text-primary sm:text-lg">
                  5. Important Features
                </h2>
              </div>
              <div className="mt-4 space-y-3.5">
                {study.features.map((feature) => (
                  <div
                    key={feature.title}
                    className="rounded-xl border border-border/80 bg-bg p-4"
                  >
                    <h3 className="text-sm font-semibold text-text-primary">
                      {feature.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-text-secondary sm:text-[0.8125rem]">
                      {feature.detail}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          </MotionReveal>

          {/* 6. Annotated Workflow Breakdown */}
          <MotionReveal distance={12} className="rounded-2xl border border-border border-t-accent/50 bg-surface p-6 sm:p-7">
            <h2 className="text-base font-semibold tracking-[-0.015em] text-text-primary sm:text-lg">
              6. Interface &amp; Workflow Breakdown
            </h2>
            <p className="mt-2 max-w-[70ch] text-sm leading-relaxed text-text-secondary">
              {study.workflowSectionNote}
            </p>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              {study.annotations.map((note) => (
                <div
                  key={note.step}
                  className="rounded-xl border border-border bg-bg p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-accent-secondary">
                      {note.step}
                    </span>
                    <span className="text-[0.6875rem] font-medium text-text-muted">
                      {note.area}
                    </span>
                  </div>
                  <h3 className="mt-2 text-sm font-semibold text-text-primary">
                    {note.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-text-secondary sm:text-[0.8125rem]">
                    {note.detail}
                  </p>
                </div>
              ))}
            </div>
          </MotionReveal>

          {/* 7. Technical Challenges & 8. Implementation Status */}
          <MotionReveal distance={12} className="grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="rounded-2xl border border-border bg-bg-secondary p-6 md:col-span-8">
              <div className="flex items-center gap-2">
                <Wrench className="h-4 w-4 text-accent-secondary" aria-hidden="true" />
                <h2 className="text-base font-semibold tracking-[-0.015em] text-text-primary sm:text-lg">
                  7. Technical Challenges &amp; Solutions
                </h2>
              </div>

              <div className="mt-4 space-y-4">
                {study.challenges.map((item) => (
                  <div
                    key={item.challenge}
                    className="rounded-xl border border-border/80 bg-bg p-4"
                  >
                    <p className="text-sm font-semibold text-text-primary">
                      {item.challenge}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-text-secondary sm:text-[0.8125rem]">
                      {item.approach}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <aside className="flex flex-col justify-between rounded-2xl border border-border-accent/55 bg-surface p-6 md:col-span-4">
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.08em] text-accent-secondary">
                  8. Current Status
                </h2>
                <p className="mt-2 inline-flex items-center gap-2 rounded-full border border-border bg-bg px-3 py-1 text-xs font-semibold text-text-primary">
                  <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                  <span>{study.status}</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                  {study.currentStatusNote}
                </p>
              </div>

              <div className="mt-6 border-t border-border/80 pt-4">
                <Link
                  href="/projects"
                  className="text-sm font-medium text-accent-secondary transition-colors duration-150 hover:text-text-primary focus-ring"
                >
                  Browse All Projects →
                </Link>
              </div>
            </aside>
          </MotionReveal>
        </div>
      </Container>
    </Section>
  );
}
