import type { Metadata } from "next";
import "./globals.css";
import { seoConfig } from "@/config/seo";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: seoConfig.defaultTitle,
    template: seoConfig.titleTemplate
  },
  description: seoConfig.description,
  openGraph: {
    title: seoConfig.defaultTitle,
    description: seoConfig.description,
    siteName: seoConfig.openGraph.siteName,
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
