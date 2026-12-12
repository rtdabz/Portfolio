import { Check } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/layout/section-header";
import { MotionReveal } from "@/components/ui/motion";
import { SECTION_IDS } from "@/data/navigation";
import { IT_SKILLS, TOOL_GROUPS } from "@/data/skills";
import { SkillCategory } from "./SkillCategory";

const SKILLS_HEADING_ID = "skills-heading";

export function Skills() {
  return (
    <Section
      id={SECTION_IDS.skills}
      bordered="top"
      spacing="compact"
      aria-labelledby={SKILLS_HEADING_ID}
    >
      <Container>
        <SectionHeader
          eyebrow="Technical skills"
          heading="My toolkit and IT skills"
          headingId={SKILLS_HEADING_ID}
        />
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {TOOL_GROUPS.map((group) => (
            <SkillCategory key={group.title} {...group} />
          ))}
        </div>

        <div className="mt-8 grid gap-7 md:grid-cols-3 md:gap-4">
          {IT_SKILLS.map(({ title, icon: Icon, tasks }) => (
            <MotionReveal key={title} className="border-t border-border pt-5 lg:px-4">
              <h3 className="flex items-center gap-3 text-base font-semibold tracking-tight text-text-primary lg:text-lg">
                <Icon aria-hidden="true" className="size-5 shrink-0 text-accent-secondary" />
                {title}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm leading-5 text-text-secondary">
                {tasks.map((task) => (
                  <li key={task} className="flex items-start gap-3">
                    <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-secondary" />
                    {task}
                  </li>
                ))}
              </ul>
            </MotionReveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
