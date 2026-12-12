"use client";
import { useParams } from "next/navigation";
import { PageSkeleton, Skeleton } from "@/components/ui/Skeleton";
import { ProjectCardSkeleton } from "@/components/sections/Projects/ProjectCardSkeleton";
import { PROJECTS } from "@/data/projects";

export default function ProjectDetailsSkeleton() {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((item) => item.slug === slug);
  return (
    <PageSkeleton label="project details" className="panel-page !max-w-3xl">
      <Skeleton className="mb-5 h-5 w-24" />
      {project && <ProjectCardSkeleton project={project} />}
    </PageSkeleton>
  );
}
