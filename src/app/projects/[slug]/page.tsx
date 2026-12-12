import { notFound } from "next/navigation";
import Link from "next/link";
import { services } from "@/data/services";
import { PROJECTS } from "@/data/projects";
import { ProjectCard } from "@/components/sections/Projects/ProjectCard";

const projects = PROJECTS.filter(
  (p) =>
    !p.caseStudyHref &&
    (p.featured || services.some((service) => service.project === p.slug)),
);
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  return (
    <main className="panel-page !max-w-3xl" id="main-content" tabIndex={-1}>
      <Link
        className="inline-block mb-5 text-sm text-accent-secondary"
        href="/projects"
      >
        ← All projects
      </Link>
      <h1 className="sr-only">{project.title}</h1>
      <div>
        <ProjectCard project={project} index={0} disableEntranceAnimation />
      </div>
    </main>
  );
}
