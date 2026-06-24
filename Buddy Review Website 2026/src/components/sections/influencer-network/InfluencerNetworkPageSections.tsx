import { CreatorBenefitsSection } from "@/components/sections/influencer-network/CreatorBenefitsSection";
import { CreatorCategoriesSection } from "@/components/sections/influencer-network/CreatorCategoriesSection";
import { CreatorOrbitSection } from "@/components/sections/influencer-network/CreatorOrbitSection";
import { CreatorOpportunitiesSection } from "@/components/sections/influencer-network/CreatorOpportunitiesSection";
import { CreatorTestimonialsSection } from "@/components/sections/influencer-network/CreatorTestimonialsSection";
import { HowItWorksSection } from "@/components/sections/influencer-network/HowItWorksSection";
import { InfluencerHero } from "@/components/sections/influencer-network/InfluencerHero";
import { InfluencerOverviewSection } from "@/components/sections/influencer-network/InfluencerOverviewSection";
import { InfluencerRegistrationCta } from "@/components/sections/influencer-network/InfluencerRegistrationCta";
import type { Locale } from "@/config/locales";
import { influencerNetworkContent } from "@/data/influencer-network";

export function InfluencerNetworkPageSections({ locale }: { locale: Locale }) {
  return (
    <>
      <InfluencerHero hero={influencerNetworkContent.hero} locale={locale} />
      <InfluencerOverviewSection
        locale={locale}
        overview={influencerNetworkContent.overview}
      />
      <CreatorOrbitSection locale={locale} />
      <CreatorBenefitsSection
        benefits={influencerNetworkContent.benefits}
        locale={locale}
      />
      <CreatorCategoriesSection
        categories={influencerNetworkContent.categories}
        locale={locale}
      />
      <HowItWorksSection
        locale={locale}
        steps={influencerNetworkContent.steps}
      />
      <CreatorOpportunitiesSection
        locale={locale}
        opportunities={influencerNetworkContent.opportunities}
      />
      <CreatorTestimonialsSection
        locale={locale}
        testimonials={influencerNetworkContent.testimonials}
      />
      <InfluencerRegistrationCta
        cta={influencerNetworkContent.registrationCta}
        locale={locale}
      />
    </>
  );
}
