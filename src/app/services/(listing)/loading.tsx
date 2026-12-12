import { servicesIntro } from "./content";
import {
  PageSkeleton,
  Skeleton,
  SkeletonLine as Line,
} from "@/components/ui/Skeleton";
import { services } from "@/data/services";
import "../services.css";

export default function ServicesSkeleton() {
  return (
    <PageSkeleton label="services" className="panel-page services-page">
      <header className="services-intro">
        <h1>
          <Line>What I can help you build</Line>
        </h1>
        <p>
          <Line>{servicesIntro}</Line>
        </p>
      </header>
      <div className="info-grid">
        {services.map(({ slug, title, summary }) => (
          <div className="tile service" key={slug}>
            <h2>
              <i className="service-icon skeleton" />
              <span>
                <Line>{title}</Line>
              </span>
            </h2>
            <p>
              <Line>{summary}</Line>
            </p>
            <span>
              <Line>View scope</Line>
              <i className="skeleton size-4" />
            </span>
          </div>
        ))}
      </div>
      <section className="tile services-banner">
        <div>
          <h2>
            <Line>Have a project in mind?</Line>
          </h2>
          <p>
            <Line>
              Tell me what you’re working on and where you’d like a hand.
            </Line>
          </p>
        </div>
        <Skeleton className="h-11 w-full shrink-0 rounded-lg border border-border min-[721px]:w-44" />
      </section>
    </PageSkeleton>
  );
}
