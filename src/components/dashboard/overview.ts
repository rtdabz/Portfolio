import { ABOUT_CONTENT } from "@/data/about";
import type { ProjectItem } from "@/types/portfolio";

export const overviewTools = [
  "React",
  "Next.js",
  "TypeScript",
  "Laravel",
  "MySQL",
  "Tailwind CSS",
  "Git",
];

export const overviewIntro = `Software developer and UI/UX designer studying BSIT at ${ABOUT_CONTENT.education.institution}. I build web and desktop apps with AI tools and practice networking and system administration.`;

export function featuredPage(projects: ProjectItem[], page = 0) {
  const pinned = projects.find(
    (project) => project.slug === "tcc-academic-scheduling",
  );
  const others = projects.filter((project) => project !== pinned);
  const total = others.length;
  const current = others.slice(page, page + 1);
  const visible = pinned ? [pinned, ...current] : current;
  return { pinned, total, visible };
}
