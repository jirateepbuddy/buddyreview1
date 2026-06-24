import { siteConfig } from "@/config/site";
import type { ContactPageContent } from "@/types/content";

export const contactContent = {
  slug: "contact",
  hero: {
    eyebrow: {
      th: "ติดต่อ Buddy Review",
      en: "Contact Buddy Review"
    },
    title: {
      th: "คุยเรื่องแคมเปญกับ Buddy Review",
      en: "Start a campaign brief with Buddy Review"
    },
    description: {
      th: "ส่งรายละเอียดเป้าหมาย ทีม Buddy Review จะช่วยประเมินแนวทางครีเอเตอร์ กลยุทธ์ งบประมาณ และรูปแบบการวัดผลที่เหมาะสม",
      en: "Share your goals and Buddy Review will help shape the creator strategy, budget range, campaign model, and measurement plan."
    },
    primaryCta: {
      label: { th: "ส่งบรีฟแคมเปญ", en: "Submit campaign brief" },
      href: "#lead-form"
    },
    secondaryCta: {
      label: { th: "ดูบริการของเรา", en: "Explore services" },
      href: "/services"
    }
  },
  seo: {
    title: {
      th: "ติดต่อ Buddy Review | Influencer Marketing Agency Thailand",
      en: "Contact Buddy Review | Influencer Marketing Agency Thailand"
    },
    description: {
      th: "ติดต่อ Buddy Review เพื่อวางแผนแคมเปญอินฟลูเอนเซอร์ ส่งบรีฟแบรนด์ หรือสมัครเข้าร่วมเครือข่ายครีเอเตอร์ในไทย",
      en: "Contact Buddy Review for influencer marketing campaigns, brand briefs, creator matching, UGC, and creator network inquiries in Thailand."
    },
    canonicalPath: "/contact",
    keywords: [
      "Buddy Review contact",
      "influencer marketing Thailand",
      "creator matching campaign",
      "brand campaign brief",
      "ติดต่อ Buddy Review"
    ]
  },
  contact: siteConfig.contact,
  audienceTypes: [
    { value: "brand", label: { th: "แบรนด์", en: "Brand" } },
    { value: "agency", label: { th: "เอเจนซี่", en: "Agency" } },
    { value: "partner", label: { th: "พาร์ตเนอร์", en: "Partner" } },
    { value: "other", label: { th: "อื่นๆ", en: "Other" } }
  ],
  conversionTypes: [
    {
      value: "brand_campaign_brief",
      label: { th: "ส่งบรีฟแคมเปญแบรนด์", en: "Brand campaign brief" },
      description: {
        th: "สำหรับแบรนด์หรือเอเจนซี่ที่ต้องการวางแผนแคมเปญ",
        en: "For brands or agencies planning creator campaigns."
      }
    },
    {
      value: "influencer_registration",
      label: {
        th: "สมัครเข้าร่วมเครือข่ายครีเอเตอร์",
        en: "Creator network registration"
      },
      description: {
        th: "สำหรับครีเอเตอร์ที่ต้องการรับโอกาสแคมเปญ",
        en: "For creators interested in campaign opportunities."
      }
    },
    {
      value: "agency_partnership",
      label: { th: "พาร์ตเนอร์ / เอเจนซี่", en: "Agency partnership" }
    },
    {
      value: "general_contact",
      label: { th: "ติดต่อทั่วไป", en: "General contact" }
    }
  ],
  inquiryPaths: [
    {
      inquiryType: "brand",
      conversionType: "brand_campaign_brief",
      title: { th: "สำหรับแบรนด์และเอเจนซี่", en: "For brands and agencies" },
      description: {
        th: "บอกเป้าหมาย สินค้า กลุ่มเป้าหมาย งบประมาณ และช่วงเวลาที่ต้องการ ทีมจะใช้ข้อมูลนี้จัดโครงแคมเปญเบื้องต้น",
        en: "Share goals, product, audience, budget, and timing so the team can prepare an initial campaign direction."
      },
      primaryCtaLabel: { th: "ส่งข้อมูลให้ทีมติดต่อกลับ", en: "Send brief" },
      fields: [
        {
          name: "name",
          label: { th: "ชื่อผู้ติดต่อ", en: "Contact name" },
          required: true
        },
        { name: "email", label: { th: "อีเมล", en: "Email" }, required: true },
        { name: "phone", label: { th: "เบอร์โทร / LINE", en: "Phone / LINE" } },
        {
          name: "company",
          label: { th: "บริษัท / แบรนด์", en: "Company / brand" },
          required: true
        },
        {
          name: "campaignGoal",
          label: { th: "เป้าหมายแคมเปญ", en: "Campaign goal" },
          required: true
        },
        {
          name: "budgetRange",
          label: { th: "งบประมาณโดยประมาณ", en: "Estimated budget" }
        },
        {
          name: "timeline",
          label: { th: "ช่วงเวลาที่ต้องการเริ่ม", en: "Expected timeline" }
        },
        {
          name: "message",
          label: { th: "รายละเอียดเพิ่มเติม", en: "Additional details" },
          required: true
        }
      ],
      successMessage: {
        th: "ทีม Buddy Review ได้รับข้อมูลแล้ว และจะติดต่อกลับเพื่อคุยรายละเอียดแคมเปญ",
        en: "Buddy Review has received your brief and will follow up to discuss campaign details."
      }
    },
    {
      inquiryType: "influencer",
      conversionType: "influencer_registration",
      title: { th: "สำหรับครีเอเตอร์", en: "For creators" },
      description: {
        th: "ฝากช่องทางโซเชียล หมวดคอนเทนต์ และข้อมูลติดต่อ เพื่อให้ทีมพิจารณาโอกาสแคมเปญที่เหมาะสม",
        en: "Share your social profile, content category, and contact details so the team can match relevant campaign opportunities."
      },
      primaryCtaLabel: {
        th: "สมัครเข้าร่วมเครือข่าย",
        en: "Join creator network"
      },
      fields: [
        {
          name: "name",
          label: { th: "ชื่อครีเอเตอร์", en: "Creator name" },
          required: true
        },
        { name: "email", label: { th: "อีเมล", en: "Email" }, required: true },
        { name: "phone", label: { th: "เบอร์โทร / LINE", en: "Phone / LINE" } },
        {
          name: "socialHandle",
          label: { th: "ช่องทางหลัก", en: "Main social profile" },
          required: true
        },
        {
          name: "contentCategory",
          label: { th: "หมวดคอนเทนต์", en: "Content category" },
          required: true
        },
        {
          name: "followerRange",
          label: { th: "จำนวนผู้ติดตาม", en: "Follower range" }
        },
        {
          name: "message",
          label: { th: "แนะนำตัวสั้นๆ", en: "Short introduction" },
          required: true
        }
      ],
      successMessage: {
        th: "ทีม Buddy Review ได้รับข้อมูลครีเอเตอร์แล้ว และจะติดต่อกลับเมื่อมีโอกาสที่เหมาะสม",
        en: "Buddy Review has received your creator profile and will follow up when there is a relevant opportunity."
      }
    }
  ],
  budgetRanges: [
    {
      value: "under_100k",
      label: { th: "ต่ำกว่า 100,000 บาท", en: "Under THB 100,000" }
    },
    {
      value: "100k_300k",
      label: { th: "100,000 - 300,000 บาท", en: "THB 100,000 - 300,000" }
    },
    {
      value: "300k_700k",
      label: { th: "300,000 - 700,000 บาท", en: "THB 300,000 - 700,000" }
    },
    {
      value: "700k_plus",
      label: { th: "มากกว่า 700,000 บาท", en: "THB 700,000+" }
    },
    { value: "not_sure", label: { th: "ยังไม่แน่ใจ", en: "Not sure yet" } }
  ],
  timelineOptions: [
    {
      value: "asap",
      label: { th: "เริ่มเร็วที่สุด", en: "As soon as possible" }
    },
    { value: "this_month", label: { th: "ภายในเดือนนี้", en: "This month" } },
    {
      value: "next_1_3_months",
      label: { th: "1 - 3 เดือนข้างหน้า", en: "Next 1 - 3 months" }
    },
    { value: "planning", label: { th: "กำลังวางแผน", en: "Planning stage" } }
  ],
  creatorFollowerRanges: [
    { value: "under_10k", label: { th: "ต่ำกว่า 10K", en: "Under 10K" } },
    { value: "10k_50k", label: { th: "10K - 50K", en: "10K - 50K" } },
    { value: "50k_100k", label: { th: "50K - 100K", en: "50K - 100K" } },
    { value: "100k_500k", label: { th: "100K - 500K", en: "100K - 500K" } },
    { value: "500k_plus", label: { th: "500K+", en: "500K+" } }
  ],
  consentText: {
    th: "ยินยอมให้ Buddy Review ติดต่อกลับและจัดเก็บข้อมูลเพื่อประเมินแคมเปญหรือโอกาสครีเอเตอร์",
    en: "I agree that Buddy Review may contact me and store this information for campaign or creator opportunity assessment."
  },
  privacyNote: {
    th: "ข้อมูลนี้ถูกเตรียมให้เชื่อมต่อ CRM, Google Sheets, HubSpot หรือ Custom API ได้ในขั้นตอนถัดไป",
    en: "This data is structured for CRM, Google Sheets, HubSpot, or custom API integration in the next step."
  },
  integrationTargets: ["crm", "google_sheets", "hubspot", "custom_api"],
  crmFieldMap: {
    conversionType: "lead_conversion_type",
    inquiryType: "lead_inquiry_type",
    audienceType: "lead_audience_type",
    name: "contact_name",
    email: "contact_email",
    phone: "contact_phone",
    company: "company_name",
    campaignGoal: "campaign_goal",
    budgetRange: "campaign_budget_range",
    timeline: "campaign_timeline",
    socialHandle: "creator_social_handle",
    contentCategory: "creator_content_category",
    followerRange: "creator_follower_range",
    utmSource: "utm_source",
    utmMedium: "utm_medium",
    utmCampaign: "utm_campaign",
    utmTerm: "utm_term",
    utmContent: "utm_content",
    referrer: "referrer_url"
  },
  schema: {
    type: "ContactPage",
    primaryTopic: {
      th: "ติดต่อเอเจนซี่อินฟลูเอนเซอร์มาร์เก็ตติ้ง",
      en: "Contact an influencer marketing agency"
    },
    serviceArea: {
      th: "ประเทศไทย",
      en: "Thailand"
    }
  }
} as const satisfies ContactPageContent;
