import type { Metadata } from "next";
import { ContactPageSections } from "@/components/sections/contact/ContactPageSections";
import type { Locale } from "@/config/locales";
import { siteConfig } from "@/config/site";
import { contactContent } from "@/data/contact";

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return {
    title: contactContent.seo.title[locale],
    description: contactContent.seo.description[locale],
    alternates: {
      canonical: `${siteConfig.url}/${locale}/contact`,
      languages: {
        th: `${siteConfig.url}/th/contact`,
        en: `${siteConfig.url}/en/contact`
      }
    },
    openGraph: {
      title: contactContent.seo.title[locale],
      description: contactContent.seo.description[locale],
      url: `${siteConfig.url}/${locale}/contact`,
      siteName: siteConfig.brandName,
      type: "website"
    }
  };
}

export default async function ContactPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;

  return <ContactPageSections locale={locale} />;
}
