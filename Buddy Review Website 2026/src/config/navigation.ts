import type { Locale } from "@/config/locales";

export type NavItem = {
  href: string;
  label: Record<Locale, string>;
};

export const mainNavigation: NavItem[] = [
  { href: "", label: { th: "Home", en: "Home" } },
  { href: "/services", label: { th: "Our Services", en: "Our Services" } },
  { href: "/about", label: { th: "เรื่องราวของเรา", en: "Our Story" } },
  { href: "/case-studies", label: { th: "Case Studies", en: "Case Studies" } },
  { href: "/blog", label: { th: "Blog", en: "Blog" } },
  {
    href: "/influencer-network",
    label: { th: "I’m Influencer", en: "I'm Influencer" }
  }
];

export const conversionNavigation = {
  brand: { href: "/contact", label: { th: "I'm Brand", en: "I'm Brand" } },
  influencer: {
    href: "/influencer-network",
    label: { th: "I'm Influencer", en: "I'm Influencer" }
  }
} as const;
