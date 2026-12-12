import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ExperienceHeader } from "@/components/sections/Experience/ExperienceHeader";
import { ChevronDown } from "lucide-react";
import { MilestoneVisual } from "@/components/sections/Experience/MilestoneVisual";
import { MotionReveal } from "@/components/ui/motion";
import { LearningJourney } from "@/components/sections/Experience/LearningJourney";
import {
  EXPERIENCE_HEADER,
  JOURNEY_MILESTONES,
} from "@/data/experience";
import { LEARNING_JOURNEY } from "@/data/learning-journey";
import { SECTION_IDS } from "@/data/navigation";

const EXPERIENCE_HEADING_ID = "experience-heading";

export function Experience() {
  return (
    <Section
      id={SECTION_IDS.experience}
      bordered="top"
      spacing="default"
      aria-labelledby={EXPERIENCE_HEADING_ID}
    >
      <Container>
        <div className="space-y-10 sm:space-y-12 lg:space-y-14">
          <ExperienceHeader
            header={EXPERIENCE_HEADER}
            headingId={EXPERIENCE_HEADING_ID}
          />

          <ol className="ml-2 border-l border-border-accent">
            {JOURNEY_MILESTONES.map((milestone, index) => (
              <li key={milestone.id} className="relative pl-6 sm:pl-10">
                <MotionReveal distance={8}>
                  <details name="journey-milestones" open={index === 0} className="milestone group border-b border-border">
                    <summary className="relative grid cursor-pointer list-none items-center gap-2 rounded-sm py-6 pr-9 focus-ring md:grid-cols-[13rem_1fr] md:gap-8 [&::-webkit-details-marker]:hidden">
                      <span aria-hidden="true" className="absolute top-8 -left-[31px] size-3 rounded-full border-2 border-border-accent bg-bg ring-4 ring-bg group-open:border-accent group-open:bg-accent sm:-left-[47px]" />
                      <span className="text-sm text-text-muted">
                        {milestone.date}
                      </span>
                      <span>
                        <span className="block text-lg font-semibold tracking-tight sm:text-xl">{milestone.title}</span>
                        <span className="mt-1 block text-sm text-text-muted">{milestone.category}</span>
                      </span>
                      <ChevronDown aria-hidden="true" className="absolute right-1 size-5 text-text-muted group-open:rotate-180 group-open:text-accent-secondary motion-safe:transition-transform motion-safe:duration-200" />
                    </summary>
                    <div className="grid items-center gap-6 pt-2 pb-8 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
                      <div className="space-y-4">
                        <h3 className="font-medium">{milestone.role}</h3>
                        {milestone.client && <p className="text-sm text-text-muted">{milestone.client}</p>}
                        <p className="max-w-[64ch] leading-relaxed text-text-secondary">{milestone.description}</p>
                        {milestone.contributions.length > 0 && (
                          <ul className="list-disc space-y-1 pl-5 text-sm text-text-secondary marker:text-accent-secondary">
                            {milestone.contributions.map((item) => <li key={item}>{item}</li>)}
                          </ul>
                        )}
                        <p className="text-sm font-medium text-text-muted">{milestone.technologies.join(" · ")}</p>
                      </div>
                      <MilestoneVisual milestone={milestone} formattedPosition={String(index + 1).padStart(2, "0")} />
                    </div>
                  </details>
                </MotionReveal>
              </li>
            ))}
          </ol>

          <LearningJourney data={LEARNING_JOURNEY} />
        </div>
      </Container>
    </Section>
  );
}
