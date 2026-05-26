import type { Metadata } from "next";
import { ServicesPageSections } from "@/components/sections/services/ServicesPageSections";
import type { Locale } from "@/config/locales";
import { siteConfig } from "@/config/site";
import { servicesContent } from "@/data/services";

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return {
    title: servicesContent.seo.title[locale],
    description: servicesContent.seo.description[locale],
    alternates: {
      canonical: `${siteConfig.url}/${locale}/services`,
      languages: {
        th: `${siteConfig.url}/th/services`,
        en: `${siteConfig.url}/en/services`
      }
    },
    openGraph: {
      title: servicesContent.seo.title[locale],
      description: servicesContent.seo.description[locale],
      url: `${siteConfig.url}/${locale}/services`,
      siteName: siteConfig.brandName,
      type: "website"
    }
  };
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;

  return <ServicesPageSections locale={locale} />;
}
