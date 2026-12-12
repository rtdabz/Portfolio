import { expertiseIntro } from "./content";
import {
  PageSkeleton,
  Skeleton,
  SkeletonLine as Line,
} from "@/components/ui/Skeleton";
import { IT_SKILLS, TOOL_GROUPS } from "@/data/skills";
import "./expertise.css";

export default function ExpertiseSkeleton() {
  return (
    <PageSkeleton label="expertise">
      <header className="expertise-intro">
        <h1>
          <Line>Technical Skills &amp; Expertise</Line>
        </h1>
        <p>
          <Line>{expertiseIntro}</Line>
        </p>
      </header>
      <div className="expertise-grid">
        {[...TOOL_GROUPS, ...IT_SKILLS].map((group) => (
          <section className="tile" key={group.title}>
            <h2>
              <i className="skeleton size-5 shrink-0" />
              <Line>{group.title}</Line>
            </h2>
            {"tools" in group ? (
              <ul className="tool-list">
                {group.tools.map((tool) => (
                  <li key={tool}>
                    <i className="skeleton size-[17px]" />
                    <Line>{tool}</Line>
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="expertise-tasks">
                {group.tasks.map((task) => (
                  <li key={task}>
                    <i className="skeleton mt-[3px] size-4 shrink-0" />
                    <span>
                      <Line>{task}</Line>
                    </span>
                  </li>
                ))}
              </ul>
            )}
            {"workflows" in group && (
              <div className="expertise-trigger w-fit">
                <Skeleton className="h-4 w-32" />
              </div>
            )}
          </section>
        ))}
      </div>
    </PageSkeleton>
  );
}
