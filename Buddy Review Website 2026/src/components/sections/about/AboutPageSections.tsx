import { AboutClosingCta } from "@/components/sections/about/AboutClosingCta";
import { AboutAwardsSection } from "@/components/sections/about/AboutAwardsSection";
import { AboutCoFoundersSection } from "@/components/sections/about/AboutCoFoundersSection";
import { AboutCultureSection } from "@/components/sections/about/AboutCultureSection";
import { AboutHero } from "@/components/sections/about/AboutHero";
import { AboutIntroSection } from "@/components/sections/about/AboutIntroSection";
import { AboutJourneySection } from "@/components/sections/about/AboutJourneySection";
import { AboutMetricsSection } from "@/components/sections/about/AboutMetricsSection";
import { AboutMissionVisionSection } from "@/components/sections/about/AboutMissionVisionSection";
import { AboutStrengthsSection } from "@/components/sections/about/AboutStrengthsSection";
import type { Locale } from "@/config/locales";
import { aboutContent } from "@/data/about";

export function AboutPageSections({ locale }: { locale: Locale }) {
  return (
    <>
      <AboutHero hero={aboutContent.hero} locale={locale} />
      <AboutIntroSection intro={aboutContent.companyIntro} locale={locale} />
      <AboutJourneySection journey={aboutContent.journey} locale={locale} />
      <AboutMissionVisionSection
        locale={locale}
        mission={aboutContent.mission}
        value={aboutContent.value}
        vision={aboutContent.vision}
      />
      <AboutStrengthsSection
        locale={locale}
        strengths={aboutContent.strengths}
      />
      <AboutAwardsSection awards={aboutContent.awards} locale={locale} />
      <AboutCoFoundersSection
        coFounders={aboutContent.coFounders}
        locale={locale}
      />
      <AboutCultureSection culture={aboutContent.teamCulture} locale={locale} />
      <AboutMetricsSection
        locale={locale}
        metrics={aboutContent.scaleMetrics}
      />
      <AboutClosingCta cta={aboutContent.closingCta} locale={locale} />
    </>
  );
}
