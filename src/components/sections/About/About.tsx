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
      spacing="compact"
      aria-labelledby={ABOUT_HEADING_ID}
    >
      <Container>
        <div className="space-y-8">
          <AboutIntroduction
            content={ABOUT_CONTENT}
            headingId={ABOUT_HEADING_ID}
          />
          <details className="border-t border-border">
            <summary className="cursor-pointer rounded-sm py-5 font-medium hover:text-accent-secondary focus-ring">
              Technical expertise and design tools
            </summary>
            <div className="space-y-8 pt-3">
              <TechnicalExpertise data={TECHNICAL_EXPERTISE} />
              <DesignTools data={DESIGN_TOOLS} />
            </div>
          </details>
        </div>
      </Container>
    </Section>
  );
}
