import { expertiseIntro } from "./content";
import { Check, type LucideIcon } from "lucide-react";
import { TOOL_GROUPS, IT_SKILLS } from "@/data/skills";
import { ToolLogo } from "@/components/sections/Skills/SkillItem";
import { WorkflowDialog } from "./WorkflowDialog";
import "./expertise.css";

export const metadata = { title: "Expertise" };

function CategoryHeading({ title, icon: Icon }: { title: string; icon: LucideIcon }) {
  return (
    <h2>
      <Icon size={20} aria-hidden="true" />
      {title}
    </h2>
  );
}

export default function ExpertisePage() {
  return (
    <main className="panel-page" id="main-content" tabIndex={-1}>
      <header className="expertise-intro">
        <h1>Technical Skills &amp; Expertise</h1>
        <p>{expertiseIntro}</p>
      </header>
      <div className="expertise-grid">
        {TOOL_GROUPS.map((group) => (
          <section key={group.title} className="tile">
            <CategoryHeading title={group.title} icon={group.icon} />
            <ul className="tool-list" aria-label={group.title}>
              {group.tools.map((tool) => (
                <li key={tool}>
                  <ToolLogo name={tool} />
                  {tool}
                </li>
              ))}
            </ul>
            {"workflows" in group && <WorkflowDialog />}
          </section>
        ))}
        {IT_SKILLS.map(({ title, tasks, icon }) => (
          <section key={title} className="tile">
            <CategoryHeading title={title} icon={icon} />
            <ul className="expertise-tasks">
              {tasks.map((task) => (
                <li key={task}>
                  <Check size={16} aria-hidden="true" />
                  {task}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
