import { SectionHeader } from "@/components/layout/section-header";
import type { ContactSectionData } from "@/data/contact";

interface ContactHeaderProps {
  header: ContactSectionData;
  headingId: string;
}

export function ContactHeader({ header, headingId }: ContactHeaderProps) {
  return (
    <SectionHeader
      eyebrow={header.eyebrow}
      heading={header.heading}
      description={header.description}
      headingId={headingId}
    />
  );
}
