import { describe, expect, it } from "vitest";
import { siteConfig } from "@/config/site";
import { localBusinessSchema, organizationSchema, websiteSchema } from "@/lib/seo/schema";

describe("schema helpers", () => {
  it("builds organization schema from site config", () => {
    expect(organizationSchema()).toMatchObject({
      "@type": "Organization",
      name: siteConfig.brandName,
      url: siteConfig.url
    });
  });

  it("localizes website schema language", () => {
    expect(websiteSchema("th")).toMatchObject({
      "@type": "WebSite",
      inLanguage: "th-TH",
      url: `${siteConfig.url}/th`
    });
    expect(websiteSchema("en")).toMatchObject({
      inLanguage: "en-US",
      url: `${siteConfig.url}/en`
    });
  });

  it("builds Thailand professional service schema", () => {
    expect(localBusinessSchema("th")).toMatchObject({
      "@type": "ProfessionalService",
      areaServed: {
        "@type": "Country",
        name: "Thailand"
      },
      serviceType: "Influencer marketing agency",
      telephone: siteConfig.contact.phone
    });
  });
});
