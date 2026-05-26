import type { Metadata } from "next";
import { InfluencerNetworkPageSections } from "@/components/sections/influencer-network/InfluencerNetworkPageSections";
import type { Locale } from "@/config/locales";
import { siteConfig } from "@/config/site";
import { influencerNetworkContent } from "@/data/influencer-network";

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return {
    title: influencerNetworkContent.seo.title[locale],
    description: influencerNetworkContent.seo.description[locale],
    alternates: {
      canonical: `${siteConfig.url}/${locale}/influencer-network`,
      languages: {
        th: `${siteConfig.url}/th/influencer-network`,
        en: `${siteConfig.url}/en/influencer-network`
      }
    },
    openGraph: {
      title: influencerNetworkContent.seo.title[locale],
      description: influencerNetworkContent.seo.description[locale],
      url: `${siteConfig.url}/${locale}/influencer-network`,
      siteName: siteConfig.brandName,
      type: "website"
    }
  };
}

export default async function InfluencerNetworkPage({
  params
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;

  return (
    <div className="influencer-page">
      <InfluencerNetworkPageSections locale={locale} />
    </div>
  );
}
