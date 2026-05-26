import { siteConfig } from "@/config/site";

export const seoConfig = {
  defaultTitle: "Buddy Review | Data-Powered Influencer Marketing",
  titleTemplate: "%s | Buddy Review",
  description: siteConfig.description,
  openGraph: {
    type: "website",
    siteName: "Buddy Review",
    image: "/og/default-og.png"
  }
} as const;
