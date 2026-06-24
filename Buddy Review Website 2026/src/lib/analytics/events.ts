export const analyticsEvents = {
  brandCtaClicked: "brand_cta_clicked",
  influencerCtaClicked: "influencer_cta_clicked",
  contactFormStarted: "contact_form_started",
  leadSubmitted: "lead_submitted",
  influencerRegistrationSubmitted: "influencer_registration_submitted",
  caseStudyViewed: "case_study_viewed",
  simulatorInteracted: "campaign_simulator_interacted",
  trendLabInteracted: "trend_lab_interacted",
  languageSwitched: "language_switched"
} as const;

export type AnalyticsEventName = (typeof analyticsEvents)[keyof typeof analyticsEvents];

export type AnalyticsPayload = Record<string, string | number | boolean | null | undefined>;
