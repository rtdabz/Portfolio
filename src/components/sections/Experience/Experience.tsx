import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ClientExperience } from "@/components/sections/Experience/ClientExperience";
import { ContributionTimeline } from "@/components/sections/Experience/ContributionTimeline";
import { ExperienceHeader } from "@/components/sections/Experience/ExperienceHeader";
import { LearningJourney } from "@/components/sections/Experience/LearningJourney";
import {
  CLIENT_EXPERIENCES,
  CONTRIBUTION_ENTRIES,
  EXPERIENCE_HEADER,
  EXPERIENCE_SECTION_LABELS,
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

          <ClientExperience
            heading={EXPERIENCE_SECTION_LABELS.clientHeading}
            entries={CLIENT_EXPERIENCES}
          />

          <div className="space-y-4 sm:space-y-5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-text-muted">
              {EXPERIENCE_SECTION_LABELS.contributionsHeading}
            </h3>

            <ContributionTimeline entries={CONTRIBUTION_ENTRIES} />
          </div>

          <LearningJourney data={LEARNING_JOURNEY} />
        </div>
      </Container>
    </Section>
  );
}
