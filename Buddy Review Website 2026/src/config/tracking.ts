export const trackingConfig = {
  ga4Id: process.env.NEXT_PUBLIC_GA4_ID,
  gtmId: process.env.NEXT_PUBLIC_GTM_ID,
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID,
  tiktokPixelId: process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID,
  sentryDsn: process.env.NEXT_PUBLIC_SENTRY_DSN
} as const;

export const conversionTrackingPlan = {
  primary: {
    eventName: "lead_submitted",
    description: "Qualified brand or agency lead submitted through the website."
  },
  secondary: {
    eventName: "influencer_registration_submitted",
    description: "Creator or influencer registration inquiry submitted."
  },
  microConversions: [
    "brand_cta_clicked",
    "influencer_cta_clicked",
    "contact_form_started",
    "campaign_simulator_interacted",
    "trend_lab_interacted",
    "case_study_viewed"
  ]
} as const;
