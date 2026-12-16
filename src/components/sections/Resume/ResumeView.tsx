"use client";

import { SkeletonImage } from "@/components/ui/SkeletonImage";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowLeft, ChevronDown, Download, Globe, Mail, MapPin, Phone, Printer } from "lucide-react";
import { Container } from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { ABOUT_CONTENT } from "@/data/about";
import { RESUME_DATA, type ResumeExperienceEntry } from "@/data/resume";

function AtsDownloads() {
  const dropdown = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const closeOutside = (event: Event) => {
      const menu = dropdown.current;
      if (menu?.open && !menu.contains(event.target as Node)) {
        menu.open = false;
      }
    };

    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, []);

  const close = () => {
    const menu = dropdown.current;
    if (menu) {
      menu.open = false;
      menu.querySelector("summary")?.focus();
    }
  };

  return (
    <details
      ref={dropdown}
      className="group relative"
      onKeyDown={(event) => {
        if (event.key === "Escape" && event.currentTarget.open) close();
      }}
    >
      <summary
        className={buttonVariants({
          variant: "secondary",
          size: "sm",
          fullWidth: true,
          className: "list-none [&::-webkit-details-marker]:hidden",
        })}
      >
        <Download className="size-3.5" aria-hidden="true" />
        ATS-friendly PDF
        <ChevronDown className="size-4 group-open:rotate-180" aria-hidden="true" />
      </summary>
      <div className="absolute right-0 top-full z-20 mt-2 w-full min-w-max rounded-xl border border-border bg-surface p-1 shadow-lg">
        {RESUME_DATA.atsDownloads.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            download
            onClick={close}
            className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-text-primary hover:bg-surface-elevated focus-ring"
          >
            <Download className="size-3.5 text-accent-secondary" aria-hidden="true" />
            {label}
          </a>
        ))}
      </div>
    </details>
  );
}

export function ResumeView() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex-1 py-8 sm:py-12 lg:py-14 print:p-0">
      <Container className="max-w-[920px] print:max-w-none print:px-0">
        {/* Top Action Bar */}
        <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-border bg-surface/85 px-4 py-3.5 [box-shadow:var(--shadow-surface-header)] md:flex-row md:items-center md:justify-between sm:px-5 print:hidden">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className="group inline-flex items-center gap-2 rounded-md py-1 text-sm font-medium text-text-secondary transition-colors duration-150 hover:text-text-primary focus-ring"
            >
              <ArrowLeft
                className="h-4 w-4 shrink-0 text-accent-secondary transition-transform duration-200 group-hover:-translate-x-1 motion-reduce:group-hover:translate-x-0"
                aria-hidden="true"
              />
              <span>Back to Portfolio</span>
            </Link>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={handlePrint}
              className={buttonVariants({
                variant: "secondary",
                size: "sm",
              })}
            >
              <Printer className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Print</span>
            </button>

            <a
              href={RESUME_DATA.pdfHref}
              download={RESUME_DATA.downloadName}
              aria-label="Download standard resume PDF"
              className={buttonVariants({
                variant: "primary",
                size: "sm",
              })}
            >
              <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Standard PDF</span>
            </a>

            <AtsDownloads />
          </div>
        </div>

        {/* Resume Document Sheet */}
        <article
          aria-label="Richie Tampoy Dadubo resume"
          className="overflow-hidden rounded-2xl border border-border bg-white text-[#1e293b] [box-shadow:var(--shadow-resume-sheet)] print:rounded-none print:border-none print:shadow-none"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 print:grid-cols-12">
            {/* Left Sidebar Column */}
            <aside className="bg-[#153953] px-6 py-8 text-[#f8fafc] md:col-span-4 md:px-6 md:py-9 print:col-span-4 print:px-6 print:py-8">
              <div className="space-y-6">
                {/* Portrait Avatar */}
                <div className="flex justify-center pb-1">
                  <div className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-white shadow-sm sm:h-36 sm:w-36">
                    <SkeletonImage
                      src={RESUME_DATA.photo.src}
                      alt={RESUME_DATA.photo.alt}
                      width={144}
                      height={144}
                      priority
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                {/* Contact */}
                <section aria-labelledby="resume-contact-heading">
                  <h2
                    id="resume-contact-heading"
                    className="mb-3 border-b border-white/40 pb-1.5 text-xs font-bold uppercase tracking-[0.12em] text-white"
                  >
                    Contact
                  </h2>
                  <ul className="space-y-2.5 text-xs leading-relaxed text-[#e2e8f0]">
                    <li className="flex items-start gap-2.5">
                      <Phone
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white"
                        aria-hidden="true"
                      />
                      <a
                        href={`tel:${RESUME_DATA.contact.phone.replace(/\s+/g, "")}`}
                        className="rounded-sm hover:text-white hover:underline focus-ring"
                      >
                        {RESUME_DATA.contact.phone}
                      </a>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Mail
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white"
                        aria-hidden="true"
                      />
                      <a
                        href={`mailto:${RESUME_DATA.contact.email}`}
                        className="break-all rounded-sm hover:text-white hover:underline focus-ring"
                      >
                        {RESUME_DATA.contact.email}
                      </a>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Globe
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white"
                        aria-hidden="true"
                      />
                      <a
                        href={`https://${RESUME_DATA.contact.website}`}
                        className="rounded-sm hover:text-white hover:underline focus-ring"
                      >
                        {RESUME_DATA.contact.website}
                      </a>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <MapPin
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white"
                        aria-hidden="true"
                      />
                      <span>{RESUME_DATA.contact.location}</span>
                    </li>
                  </ul>
                </section>

                {/* Education */}
                <section aria-labelledby="resume-education-heading">
                  <h2
                    id="resume-education-heading"
                    className="mb-3 border-b border-white/40 pb-1.5 text-xs font-bold uppercase tracking-[0.12em] text-white"
                  >
                    Education
                  </h2>
                  {ABOUT_CONTENT.education.map((school) => (
                    <div key={school.institution} className="mt-3 break-inside-avoid">
                      <p className="text-xs font-bold text-white">
                        {school.period}
                      </p>
                      <p className="mt-1 text-xs font-bold uppercase tracking-[0.03em] text-[#f1f5f9]">
                        {school.institution}
                      </p>
                      <ul className="mt-1.5 list-disc pl-4 text-xs leading-relaxed text-[#e2e8f0]">
                        <li>{school.program}</li>
                      </ul>
                    </div>
                  ))}
                </section>

                {/* Skills */}
                <section aria-labelledby="resume-skills-heading">
                  <h2
                    id="resume-skills-heading"
                    className="mb-3 border-b border-white/40 pb-1.5 text-xs font-bold uppercase tracking-[0.12em] text-white"
                  >
                    Skills
                  </h2>
                  <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[#e2e8f0]">
                    {RESUME_DATA.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </section>

                {/* Languages */}
                <section aria-labelledby="resume-languages-heading">
                  <h2
                    id="resume-languages-heading"
                    className="mb-3 border-b border-white/40 pb-1.5 text-xs font-bold uppercase tracking-[0.12em] text-white"
                  >
                    Languages
                  </h2>
                  <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[#e2e8f0]">
                    {RESUME_DATA.languages.map((language) => (
                      <li key={language}>{language}</li>
                    ))}
                  </ul>
                </section>
              </div>
            </aside>

            {/* Right Main Content Column */}
            <div className="bg-white px-6 py-8 md:col-span-8 md:px-9 md:py-10 print:col-span-8 print:px-8 print:py-8">
              <div className="space-y-6">
                {/* Resume Hero Header */}
                <header>
                  <h1 className="text-2xl leading-tight tracking-[0.03em] text-[#334155] uppercase sm:text-[1.75rem]">
                    <span className="font-extrabold text-[#153953]">
                      {RESUME_DATA.firstName}{" "}
                    </span>
                    <span className="font-normal">{RESUME_DATA.restName}</span>
                  </h1>
                  <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.05em] text-[#475569] sm:text-sm">
                    {RESUME_DATA.headline}
                  </p>
                  <div
                    aria-hidden="true"
                    className="mt-3 h-0.5 w-14 bg-[#153953]"
                  />
                </header>

                {/* Profile */}
                <section aria-labelledby="resume-profile-heading">
                  <h2
                    id="resume-profile-heading"
                    className="mb-2.5 border-b border-[#cbd5e1] pb-1.5 text-xs font-bold uppercase tracking-[0.1em] text-[#153953] sm:text-[0.8125rem]"
                  >
                    Profile
                  </h2>
                  <p className="text-xs leading-[1.65] text-[#334155] sm:text-[0.8125rem]">
                    {RESUME_DATA.profile}
                  </p>
                </section>

                <ExperienceSection
                  headingId="resume-projects-heading"
                  title="Project Experience"
                  entries={RESUME_DATA.projects}
                />
                <ExperienceSection
                  headingId="resume-experience-heading"
                  title="Relevant Experience"
                  entries={RESUME_DATA.experience}
                />

                <section aria-labelledby="resume-training-heading">
                  <h2
                    id="resume-training-heading"
                    className="mb-2.5 border-b border-[#cbd5e1] pb-1.5 text-xs font-bold uppercase tracking-[0.1em] text-[#153953] sm:text-[0.8125rem]"
                  >
                    Certifications &amp; Training
                  </h2>

                  <ul className="list-disc space-y-1 pl-4 text-xs leading-[1.55] text-[#334155]">
                    {RESUME_DATA.training.map(({ title, details }) => (
                      <li key={title} className="break-inside-avoid">
                        <strong>{title}</strong>
                        <p>{details}</p>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>
          </div>
        </article>
      </Container>
    </div>
  );
}

function ExperienceSection({
  headingId,
  title,
  entries,
}: {
  headingId: string;
  title: string;
  entries: readonly ResumeExperienceEntry[];
}) {
  return (
    <section aria-labelledby={headingId}>
      <h2
        id={headingId}
        className="mb-3.5 border-b border-[#cbd5e1] pb-1.5 text-xs font-bold uppercase tracking-[0.1em] text-[#153953] sm:text-[0.8125rem]"
      >
        {title}
      </h2>

      <div className="relative space-y-4 pl-4 before:pointer-events-none before:absolute before:top-2 before:bottom-2 before:left-[3px] before:w-[1.5px] before:bg-[#475569]">
        {entries.map((entry) => (
          <div key={entry.title} className="relative break-inside-avoid">
            <span
              aria-hidden="true"
              className="absolute top-1.5 -left-4 h-2 w-2 rounded-full bg-[#153953]"
            />

            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h3 className="text-[0.8125rem] font-bold text-[#1e293b] sm:text-sm">
                {entry.title}
              </h3>
              <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.04em] text-[#475569]">
                {entry.badge}
              </span>
            </div>

            <p className="mt-0.5 text-xs font-medium text-[#334155]">
              {entry.meta}
            </p>

            <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs leading-[1.55] text-[#334155]">
              {entry.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
