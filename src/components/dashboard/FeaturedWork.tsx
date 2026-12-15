"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  FolderKanban,
} from "lucide-react";
import { SkeletonImage } from "@/components/ui/SkeletonImage";
import { featuredPage } from "./overview";
import type { ProjectItem } from "@/types/portfolio";

export function FeaturedWork({ projects }: { projects: ProjectItem[] }) {
  const [page, setPage] = useState(0);
  const { pinned, total, visible } = featuredPage(projects, page);
  return (
    <section className="tile work-pair" aria-label="Featured projects">
      <div className="work-heading">
        <h2>
          <Link href="/projects" aria-label="View all projects">
            <FolderKanban />
            Featured projects
            <ArrowUpRight />
          </Link>
        </h2>
        {total > 1 && (
          <div className="pair-controls">
            <button
              type="button"
              aria-label="Previous featured projects"
              onClick={() => setPage((page + total - 1) % total)}
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              aria-label="Next featured projects"
              onClick={() => setPage((page + 1) % total)}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
      <div className="work-list" aria-live="polite">
        {visible.map((project) => (
          <Link
            className="work-item"
            key={project.slug}
            href={project.caseStudyHref ?? project.liveUrl ?? "/projects/" + project.slug}
          >
            {project.image && (
              <SkeletonImage
                src={project.image.src}
                alt={project.image.alt}
                width={440}
                height={230}
                sizes="(max-width: 600px) 41vw, 260px"
              />
            )}
            <h3>
              {project === pinned ? "TCCSched" : project.title.split(" — ")[0]}
            </h3>
            <p>{project.dashboardSummary}</p>
            <div className="work-tech">
              {project.technologies.slice(0, 3).map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
