import type { Metadata } from "next";
import { seoConfig } from "@/config/seo";
import { siteConfig } from "@/config/site";

export function createMetadata(title: string, description = seoConfig.description): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: siteConfig.url,
      siteName: seoConfig.openGraph.siteName,
      type: "website"
    }
  };
}
