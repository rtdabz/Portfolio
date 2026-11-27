import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SkillCategory } from "@/components/sections/Skills/SkillCategory";
import { SkillsHeader } from "@/components/sections/Skills/SkillsHeader";
import { SECTION_IDS } from "@/data/navigation";
import { SKILL_CATEGORIES, SKILLS_HEADER } from "@/data/skills";

const SKILLS_HEADING_ID = "skills-heading";

export function Skills() {
  const primaryCategories = SKILL_CATEGORIES.filter(
    (category) => category.tier === "primary",
  );
  const secondaryCategories = SKILL_CATEGORIES.filter(
    (category) => category.tier === "secondary",
  );

  return (
    <Section
      id={SECTION_IDS.skills}
      surface="secondary"
      bordered="top"
      spacing="default"
      aria-labelledby={SKILLS_HEADING_ID}
    >
      <Container>
        <div className="space-y-10 sm:space-y-12 lg:space-y-14">
          <SkillsHeader
            header={SKILLS_HEADER}
            headingId={SKILLS_HEADING_ID}
          />

          <div className="space-y-6 lg:space-y-7">
            {primaryCategories.length > 0 && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
                {primaryCategories.map((category, index) => (
                  <SkillCategory
                    key={category.id}
                    category={category}
                    index={index}
                  />
                ))}
              </div>
            )}

            {secondaryCategories.length > 0 && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
                {secondaryCategories.map((category, index) => {
                  const isOddLastOnTablet =
                    secondaryCategories.length % 2 === 1 &&
                    index === secondaryCategories.length - 1;

                  return (
                    <SkillCategory
                      key={category.id}
                      category={category}
                      index={index}
                      className={
                        isOddLastOnTablet ? "md:col-span-2 lg:col-span-1" : undefined
                      }
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}
