import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ContributionTimeline } from "@/components/sections/Experience/ContributionTimeline";
import { ExperienceHeader } from "@/components/sections/Experience/ExperienceHeader";
import { LearningJourney } from "@/components/sections/Experience/LearningJourney";
import { CONTRIBUTION_ENTRIES, EXPERIENCE_HEADER } from "@/data/experience";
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

          <ContributionTimeline entries={CONTRIBUTION_ENTRIES} />

          <LearningJourney data={LEARNING_JOURNEY} />
        </div>
      </Container>
    </Section>
  );
}
