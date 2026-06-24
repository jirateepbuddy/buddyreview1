import { brand } from "@/config/brand";

export const siteConfig = {
  name: "Buddy Review Website 2026",
  brandName: brand.name,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.buddyreview.co",
  description:
    "Data-powered influencer marketing agency in Thailand for measurable creator campaigns.",
  contact: {
    company: "Bubblely Co., Ltd. / Buddy Review",
    address:
      "1010 Shinawatra Tower 3, Room 603, 6th floor, Vibhavadi Rangsit Rd, Chatuchak, Bangkok 10900",
    phone: "088-686-1676",
    emails: [
      "Info@buddyreview.co",
      "Marketing@buddyreview.co",
      "recruit@buddyreview.co"
    ],
    registration: "DBD Registered / E-Commerce Registration No. 0105562115475",
    socialMedia: [
      {
        label: "Facebook",
        href: "https://www.facebook.com/buddyreview",
        icon: "/social/facebook.png"
      },
      {
        label: "Instagram",
        href: "https://linktr.ee/buddyreview.th",
        icon: "/social/instagram.png"
      },
      {
        label: "TikTok",
        href: "https://linktr.ee/buddyreview.th",
        icon: "/social/tiktok.png"
      },
      {
        label: "YouTube",
        href: "https://linktr.ee/buddyreview.th",
        icon: "/social/youtube.png"
      },
      {
        label: "LINE",
        href: "https://linktr.ee/buddyreview.th",
        icon: "/social/line.png"
      },
      {
        label: "LinkedIn",
        href: "https://linktr.ee/buddyreview.th",
        icon: "/social/linkedin.png"
      },
      {
        label: "Lemon8",
        href: "https://www.lemon8-app.com/buddyreview_th?region=th",
        icon: "/social/lemon8.jpg"
      }
    ]
  }
} as const;
