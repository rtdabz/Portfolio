import {
  PageSkeleton,
  Skeleton,
  SkeletonLine as Line,
} from "@/components/ui/Skeleton";
import { Container } from "@/components/layout/container";
import { ABOUT_CONTENT } from "@/data/about";
import { RESUME_DATA as resume } from "@/data/resume";

function ResumeSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="mb-3 border-b border-border pb-1.5 font-bold uppercase tracking-widest">
        <Line>{title}</Line>
      </h2>
      {children}
    </section>
  );
}
function Items({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-1 pl-4 text-xs leading-[1.55] [aside_&]:space-y-1.5 [aside_&]:leading-relaxed">
      {items.map((text) => (
        <li key={text}>
          <Line>{text}</Line>
        </li>
      ))}
    </ul>
  );
}
export default function ResumeSkeleton() {
  return (
    <PageSkeleton
      label="résumé"
      className="flex flex-1 flex-col bg-bg outline-none"
    >
      <div className="flex-1 py-8 sm:py-12 lg:py-14">
        <Container className="max-w-[920px]">
          <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-border bg-surface/85 px-4 py-3.5 md:flex-row md:items-center md:justify-between sm:px-5">
            <Skeleton className="h-7 w-36" />
            <div className="flex flex-col gap-2.5 max-sm:[&>*]:w-full sm:flex-row sm:flex-wrap">
              <Skeleton className="h-9 w-20" />
              <Skeleton className="h-9 w-36" />
              <Skeleton className="h-9 w-40" />
            </div>
          </div>
          <article className="grid overflow-hidden rounded-2xl border border-border text-xs md:grid-cols-12">
            <aside className="space-y-6 bg-bg-secondary px-6 py-8 md:col-span-4 md:py-9">
              <div className="pb-1">
                <Skeleton className="mx-auto size-32 rounded-full sm:size-36" />
              </div>
              <ResumeSection title="Contact">
                <div className="space-y-2.5 leading-relaxed">
                  {Object.values(resume.contact).map((text) => (
                    <div className="flex items-start gap-2.5" key={text}>
                      <Skeleton className="mt-0.5 size-3.5 shrink-0" />
                      <span className="break-all">
                        <Line>{text}</Line>
                      </span>
                    </div>
                  ))}
                </div>
              </ResumeSection>
              <ResumeSection title="Education">
                {ABOUT_CONTENT.education.map((school) => (
                  <div key={school.institution} className="mt-3 break-inside-avoid">
                    <p className="font-bold">
                      <Line>{school.period}</Line>
                    </p>
                    <p className="mt-1 font-bold tracking-[0.03em]">
                      <Line>{school.institution}</Line>
                    </p>
                    <div className="mt-1.5">
                      <Items items={[school.program]} />
                    </div>
                  </div>
                ))}
              </ResumeSection>
              <ResumeSection title="Skills">
                <Items items={resume.skills} />
              </ResumeSection>
              <ResumeSection title="Languages">
                <Items items={resume.languages} />
              </ResumeSection>
            </aside>
            <div className="space-y-6 px-6 py-8 sm:text-[0.8125rem] md:col-span-8 md:px-9 md:py-10">
              <header>
                <h1 className="text-2xl leading-tight tracking-[0.03em] sm:text-[1.75rem]">
                  <Line>
                    <b>{resume.firstName}</b> {resume.restName}
                  </Line>
                </h1>
                <p className="mt-1.5 text-xs font-medium tracking-[0.05em] sm:text-sm">
                  <Line>{resume.headline}</Line>
                </p>
                <Skeleton className="mt-3 h-0.5 w-14" />
              </header>
              <ResumeSection title="Profile">
                <p className="leading-[1.65]">
                  <Line>{resume.profile}</Line>
                </p>
              </ResumeSection>
              <ResumeSection title="Project Experience">
                <div className="space-y-4 border-l border-border pl-4">
                  {resume.projects.map((project) => (
                    <div className="relative" key={project.title}>
                      <Skeleton className="absolute top-1.5 -left-5 size-2 rounded-full" />
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                        <h3 className="text-[0.8125rem] font-bold sm:text-sm">
                          <Line>{project.title}</Line>
                        </h3>
                        <span className="text-[0.6875rem]">
                          <Line>{project.badge}</Line>
                        </span>
                      </div>
                      <p className="mt-0.5 mb-1.5 text-xs font-medium">
                        <Line>{project.meta}</Line>
                      </p>
                      <Items items={project.bullets} />
                    </div>
                  ))}
                </div>
              </ResumeSection>
              <ResumeSection title="Certifications &amp; Training">
                {resume.training.map(({ title, details }) => (
                  <div key={title} className="mb-1 pl-4 text-xs">
                    <p className="font-bold"><Line>{title}</Line></p>
                    <p><Line>{details}</Line></p>
                  </div>
                ))}
              </ResumeSection>
            </div>
          </article>
        </Container>
      </div>
    </PageSkeleton>
  );
}
