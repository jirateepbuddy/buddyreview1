import type { Metadata } from "next";
import { HomePageSections } from "@/components/sections/home/HomePageSections";
import type { Locale } from "@/config/locales";
import { siteConfig } from "@/config/site";
import { homeContent } from "@/data/home";

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return {
    title: homeContent.seo.title[locale],
    description: homeContent.seo.description[locale],
    alternates: {
      canonical: `${siteConfig.url}/${locale}`,
      languages: {
        th: `${siteConfig.url}/th`,
        en: `${siteConfig.url}/en`
      }
    },
    openGraph: {
      title: homeContent.seo.title[locale],
      description: homeContent.seo.description[locale],
      url: `${siteConfig.url}/${locale}`,
      siteName: siteConfig.brandName,
      type: "website"
    }
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;

  return <HomePageSections locale={locale} />;
}
