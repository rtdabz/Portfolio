import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ContactHeader } from "@/components/sections/Contact/ContactHeader";
import { ContactLinks } from "@/components/sections/Contact/ContactLinks";
import { CONTACT_CONTENT, getContactChannels } from "@/data/contact";
import { SECTION_IDS } from "@/data/navigation";

const CONTACT_HEADING_ID = "contact-heading";

export function Contact() {
  const channels = getContactChannels();

  return (
    <Section
      id={SECTION_IDS.contact}
      bordered="top"
      spacing="default"
      aria-labelledby={CONTACT_HEADING_ID}
    >
      <Container>
        <div className="showcase-light grid grid-cols-1 gap-8 rounded-[20px] border border-border p-5 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-14 lg:p-14 xl:gap-20">
          <div className="lg:col-span-6">
            <ContactHeader
              header={CONTACT_CONTENT}
              headingId={CONTACT_HEADING_ID}
            />
          </div>

          <div className="lg:col-span-6">
            <ContactLinks content={CONTACT_CONTENT} channels={channels} />
          </div>
        </div>
      </Container>
    </Section>
  );
}
