import type { Metadata } from "next";
import { AboutPageSections } from "@/components/sections/about/AboutPageSections";
import type { Locale } from "@/config/locales";
import { siteConfig } from "@/config/site";
import { aboutContent } from "@/data/about";

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return {
    title: aboutContent.seo.title[locale],
    description: aboutContent.seo.description[locale],
    alternates: {
      canonical: `${siteConfig.url}/${locale}/about`,
      languages: {
        th: `${siteConfig.url}/th/about`,
        en: `${siteConfig.url}/en/about`
      }
    },
    openGraph: {
      title: aboutContent.seo.title[locale],
      description: aboutContent.seo.description[locale],
      url: `${siteConfig.url}/${locale}/about`,
      siteName: siteConfig.brandName,
      type: "website"
    }
  };
}

export default async function AboutPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;

  return <AboutPageSections locale={locale} />;
}
