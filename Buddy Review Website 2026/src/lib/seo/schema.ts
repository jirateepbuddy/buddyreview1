import { siteConfig } from "@/config/site";
import type { Locale } from "@/config/locales";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.brandName,
    url: siteConfig.url,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.contact.phone,
      contactType: "sales"
    }
  };
}

export function websiteSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.brandName,
    url: `${siteConfig.url}/${locale}`,
    inLanguage: locale === "th" ? "th-TH" : "en-US",
    publisher: {
      "@type": "Organization",
      name: siteConfig.brandName,
      url: siteConfig.url
    }
  };
}

export function localBusinessSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.brandName,
    legalName: siteConfig.contact.company,
    url: `${siteConfig.url}/${locale}`,
    telephone: siteConfig.contact.phone,
    email: siteConfig.contact.emails[0],
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.contact.address,
      addressLocality: "Bangkok",
      addressCountry: "TH"
    },
    areaServed: {
      "@type": "Country",
      name: "Thailand"
    },
    serviceType: "Influencer marketing agency"
  };
}
