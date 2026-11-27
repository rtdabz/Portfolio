import type { Metadata } from "next";
import { AllProjectsView } from "@/components/sections/Projects/AllProjectsView";
import { PROJECTS_ARCHIVE_HEADER } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: PROJECTS_ARCHIVE_HEADER.description,
};

export default function ProjectsPage() {
  return (
    <main className="flex flex-1 flex-col bg-bg">
      <AllProjectsView />
    </main>
  );
}
