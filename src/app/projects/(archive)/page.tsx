import type { Metadata } from "next";
import { ProjectsArchiveGrid } from "@/components/sections/Projects/ProjectsArchiveGrid";
import { GitHubActivity } from "@/components/sections/GitHub/GitHubActivity";
import { PROJECTS_ARCHIVE_HEADER } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: PROJECTS_ARCHIVE_HEADER.description,
};

export default function ProjectsPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex flex-1 flex-col outline-none"
    >
      <div className="panel-page !pb-8">
        <h1 className="sr-only">Projects</h1>
        <ProjectsArchiveGrid />
      </div>
      <GitHubActivity />
    </main>
  );
}
