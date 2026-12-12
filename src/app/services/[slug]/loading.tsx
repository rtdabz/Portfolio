"use client";
import { useParams } from "next/navigation";
import {
  PageSkeleton,
  Skeleton,
  SkeletonLine as Line,
} from "@/components/ui/Skeleton";
import { services } from "@/data/services";
import { PROJECTS } from "@/data/projects";
export default function ServiceDetailsSkeleton() {
  const { slug } = useParams<{ slug: string }>();
  const service = services.find((item) => item.slug === slug);
  const work = PROJECTS.find((item) => item.slug === service?.project);
  return (
    <PageSkeleton label="service details">
      <Skeleton className="mb-5 h-5 w-24" />
      {service && (
        <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
          <section className="tile">
            <Skeleton className="mb-4 size-7" />
            <h1 className="text-2xl font-semibold tracking-tight">
              <Line>{service.title}</Line>
            </h1>
            <p>
              <Line>{service.summary}</Line>
            </p>
            <h2 className="mt-7">
              <Line>What I can help with</Line>
            </h2>
            <ul className="mt-4 space-y-4 text-sm leading-relaxed">
              {service.scope.map((text) => (
                <li key={text} className="flex gap-3">
                  <Skeleton className="mt-1 size-4 shrink-0" />
                  <span>
                    <Line>{text}</Line>
                  </span>
                </li>
              ))}
            </ul>
            <h2 className="mt-7">
              <Line>Tools and technologies</Line>
            </h2>
            <ul className="tool-list">
              {service.tools.map((tool) => (
                <li key={tool}>
                  <Line>{tool}</Line>
                </li>
              ))}
            </ul>
            <Skeleton className="mt-7 h-10 w-40 rounded-lg" />
          </section>
          <div className="tile service self-start">
            {work && <Skeleton className="mb-4 h-4 w-28" />}
            {work?.image && (
              <div
                className="skeleton mb-5 w-full rounded-lg"
                style={{
                  aspectRatio:
                    (work.image.width ?? 540) / (work.image.height ?? 280),
                }}
              />
            )}
            <h2>
              <Line>{work?.title ?? "Hands-on IT practice"}</Line>
            </h2>
            <p>
              <Line>
                {work?.selectedSummary ??
                  work?.description ??
                  "Explore the tools and tasks I practice alongside my software projects."}
              </Line>
            </p>
            <span>
              <Line>{work ? "Explore project" : "View expertise"}</Line>
              <i className="skeleton size-4" />
            </span>
          </div>
        </div>
      )}
    </PageSkeleton>
  );
}
