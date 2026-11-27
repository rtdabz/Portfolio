import { cacheLife } from "next/cache";
import { Container } from "@/components/layout/container";
import { FooterBottom } from "@/components/layout/FooterBottom";
import { FooterBrand } from "@/components/layout/FooterBrand";
import { FooterNavigation } from "@/components/layout/FooterNavigation";
import { FooterSocialLinks } from "@/components/layout/FooterSocialLinks";
import { FOOTER_CONTENT } from "@/data/footer";
import { BRAND_IDENTITY, NAVIGATION_ITEMS } from "@/data/navigation";
import { getConfiguredSocialLinks } from "@/data/social";

async function getDynamicCurrentYear(): Promise<number> {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer() {
  const currentYear = await getDynamicCurrentYear();
  const configuredChannels = getConfiguredSocialLinks();

  return (
    <footer
      aria-label="Site footer"
      className="border-t border-border bg-bg shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] print:hidden"
    >
      <Container className="py-10 sm:py-12 lg:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8 lg:gap-12">
          <div className="md:col-span-5">
            <FooterBrand
              brand={BRAND_IDENTITY}
              description={FOOTER_CONTENT.brandDescription}
            />
          </div>

          <div className="md:col-span-3">
            <FooterNavigation
              heading={FOOTER_CONTENT.navigationHeading}
              items={NAVIGATION_ITEMS}
            />
          </div>

          <div className="md:col-span-4">
            <FooterSocialLinks
              heading={FOOTER_CONTENT.connectHeading}
              channels={configuredChannels}
              unavailableNote={FOOTER_CONTENT.unavailableChannelsNote}
              assistantButtonLabel={FOOTER_CONTENT.assistantButtonLabel}
            />
          </div>
        </div>

        <FooterBottom
          year={currentYear}
          ownerName={BRAND_IDENTITY.name}
          rightsReservedText={FOOTER_CONTENT.rightsReservedText}
          closingPhrase={FOOTER_CONTENT.closingPhrase}
          backToTopLabel={FOOTER_CONTENT.backToTopLabel}
          backToTopAriaLabel={FOOTER_CONTENT.backToTopAriaLabel}
        />
      </Container>
    </footer>
  );
}
