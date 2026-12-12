import { ChevronDown, Layers } from "lucide-react";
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
          <details className="group/tools border-y border-border">
            <summary className="flex cursor-pointer list-none items-center gap-3 rounded-sm py-5 font-medium transition-colors hover:text-accent-secondary focus-ring [&::-webkit-details-marker]:hidden">
              <Layers aria-hidden="true" className="size-5 shrink-0 text-accent-secondary" />
              Technical expertise and design tools
              <ChevronDown aria-hidden="true" className="ml-auto size-5 shrink-0 text-text-secondary transition-transform group-open/tools:rotate-180 motion-reduce:transition-none" />
            </summary>
            <div className="space-y-8 pt-3 pb-8">
              <TechnicalExpertise data={TECHNICAL_EXPERTISE} />
              <DesignTools data={DESIGN_TOOLS} />
            </div>
          </details>
        </div>
      </Container>
    </Section>
  );
}
