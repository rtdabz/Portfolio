import {
  PageSkeleton,
  Skeleton,
  SkeletonLine as Line,
} from "@/components/ui/Skeleton";
import {
  featuredPage,
  overviewIntro,
  overviewTools,
} from "@/components/dashboard/overview";
import { ABOUT_SUMMARY } from "@/data/about";
import { JOURNEY_MILESTONES } from "@/data/experience";
import { getFeaturedProjects } from "@/data/projects";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";
import "../overview.css";

function TileHeading({ title }: { title: string }) {
  return (
    <h2>
      <Skeleton className="size-[31px] shrink-0 rounded-[9px]" />
      <Line>{title}</Line>
      <Skeleton className="ml-auto size-4 shrink-0" />
    </h2>
  );
}

function FeaturedSkeleton() {
  const { pinned, total, visible } = featuredPage(getFeaturedProjects());
  return (
    <section className="tile work-pair">
      <div className="work-heading">
        <TileHeading title="Featured projects" />
        {total > 1 && (
          <div className="pair-controls">
            <Skeleton className="size-[30px]" />
            <Skeleton className="size-[30px]" />
          </div>
        )}
      </div>
      <div className="work-list">
        {visible.map((project) => (
          <div className="work-item" key={project.slug}>
            {project.image && <Skeleton className="work-preview" />}
            <h3>
              <Line>
                {project === pinned
                  ? "TCCSched"
                  : project.title.split(" — ")[0]}
              </Line>
            </h3>
            <p>
              <Line>{project.dashboardSummary}</Line>
            </p>
            <div className="work-tech">
              {project.technologies.slice(0, 3).map((tool) => (
                <span className="skeleton" key={tool}>
                  {tool}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function OverviewSkeleton() {
  return (
    <PageSkeleton label="overview" className="panel-page overview">
      <header className="overview-intro" aria-hidden="true">
        <h1>
          <Line>Hi, I’m {siteConfig.name}.</Line>
        </h1>
        <p>
          <Line>{overviewIntro}</Line>
        </p>
        <div className="primary skeleton">Get in touch</div>
      </header>
      <div className="tool-strip" aria-hidden="true">
        <strong>
          <Line>Tools I use</Line>
          <i className="skeleton size-[15px]" />
        </strong>
        <div className="tool-viewport">
          <div className="tool-group">
            {overviewTools.map((name) => (
              <span className="tool-item" key={name}>
                <i className="skeleton size-4 min-[621px]:size-5" />
                <Line>{name}</Line>
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="overview-grid" aria-hidden="true">
        <FeaturedSkeleton />
        <section className="tile academic">
          <TileHeading title="Credentials" />
          <div className="defense skeleton">
            <span>
              <Line>Capstone final defense</Line>
            </span>
          </div>
        </section>
        <section className="tile profile-note">
          <TileHeading title="About me" />
          <div className="profile-summary">
            {ABOUT_SUMMARY.map((paragraph) => (
              <p key={paragraph}>
                <Line>{paragraph}</Line>
              </p>
            ))}
          </div>
          <div className="overview-link">
            <Line>Read my story</Line>
          </div>
        </section>
        <section className="tile feedback">
          <TileHeading title="Testimonials" />
          <div>
            <Skeleton className="size-[52px] rounded-full" />
            <h3>
              <Line>Worked with me?</Line>
            </h3>
            <p>
              <Line>I’d love to hear about your experience.</Line>
            </p>
            <div className="overview-link">
              <Line>Share feedback</Line>
            </div>
          </div>
        </section>
        <section className="tile overview-services">
          <TileHeading title="Services" />
          <ul>
            {services.map(({ slug, shortTitle }) => (
              <li key={slug}>
                <div className="service-row">
                  <Skeleton className="size-4 shrink-0" />
                  <Line>{shortTitle}</Line>
                  <Skeleton className="ml-auto size-[14px] shrink-0" />
                </div>
              </li>
            ))}
          </ul>
        </section>
        <section className="tile milestones">
          <TileHeading title="My journey" />
          <ul>
            {JOURNEY_MILESTONES.map(({ id, title, category, date }) => (
              <li key={id}>
                <div>
                  <h3>
                    <Line>{title.split(" — ")[0]}</Line>
                  </h3>
                  <p>
                    <Line>{category}</Line>
                  </p>
                </div>
                <span>
                  <Line>{date}</Line>
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </PageSkeleton>
  );
}
