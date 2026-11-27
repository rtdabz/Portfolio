import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { AboutIntroduction } from "@/components/sections/About/AboutIntroduction";
import { DesignTools } from "@/components/sections/About/DesignTools";
import { TechnicalExpertise } from "@/components/sections/About/TechnicalExpertise";
import { ABOUT_CONTENT } from "@/data/about";
import { DESIGN_TOOLS } from "@/data/design-tools";
import { TECHNICAL_EXPERTISE } from "@/data/expertise";
import { SECTION_IDS } from "@/data/navigation";

const ABOUT_HEADING_ID = "about-heading";

export function About() {
  return (
    <Section
      id={SECTION_IDS.about}
      surface="secondary"
      bordered="top"
      spacing="default"
      aria-labelledby={ABOUT_HEADING_ID}
    >
      <Container>
        <div className="space-y-12 sm:space-y-14 lg:space-y-16">
          <AboutIntroduction
            content={ABOUT_CONTENT}
            headingId={ABOUT_HEADING_ID}
          />
          <TechnicalExpertise data={TECHNICAL_EXPERTISE} />
          <DesignTools data={DESIGN_TOOLS} />
        </div>
      </Container>
    </Section>
  );
}
