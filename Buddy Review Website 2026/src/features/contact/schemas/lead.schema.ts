import { z } from "zod";

const emptyStringToUndefined = (value: unknown) =>
  typeof value === "string" && value.trim().length === 0 ? undefined : value;

const optionalText = z.preprocess(
  emptyStringToUndefined,
  z.string().trim().max(500).optional()
);
const optionalUrl = z.preprocess(
  emptyStringToUndefined,
  z.string().trim().url().max(500).optional()
);

export const leadInquiryTypeSchema = z.enum(["brand", "influencer"]);

export const leadConversionTypeSchema = z.enum([
  "brand_campaign_brief",
  "influencer_registration",
  "agency_partnership",
  "general_contact"
]);

export const leadAudienceTypeSchema = z.enum([
  "brand",
  "agency",
  "influencer",
  "partner",
  "other"
]);

export const leadUtmSchema = z.object({
  source: optionalText,
  medium: optionalText,
  campaign: optionalText,
  term: optionalText,
  content: optionalText
});

export const leadSchema = z
  .object({
    inquiryType: leadInquiryTypeSchema.default("brand"),
    conversionType: leadConversionTypeSchema.default("brand_campaign_brief"),
    audienceType: leadAudienceTypeSchema,
    locale: z.enum(["th", "en"]).default("th"),
    name: z.string().trim().min(2).max(120),
    email: z.string().trim().email().max(180),
    phone: optionalText,
    lineId: optionalText,
    company: optionalText,
    jobTitle: optionalText,
    website: optionalUrl,
    campaignGoal: optionalText,
    budgetRange: optionalText,
    timeline: optionalText,
    productCategory: optionalText,
    targetAudience: optionalText,
    socialHandle: optionalText,
    primaryPlatform: optionalText,
    contentCategory: optionalText,
    followerRange: optionalText,
    mediaKitUrl: optionalUrl,
    message: z.string().trim().min(10).max(2000),
    consentToContact: z.boolean().refine(Boolean, {
      message: "Consent to contact is required"
    }),
    referrer: optionalUrl,
    landingPage: optionalUrl,
    utm: leadUtmSchema.optional(),
    utmSource: optionalText,
    utmMedium: optionalText,
    utmCampaign: optionalText,
    utmTerm: optionalText,
    utmContent: optionalText
  })
  .superRefine((data, context) => {
    if (data.inquiryType === "brand") {
      if (!data.company) {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Company is required for brand inquiries",
          path: ["company"]
        });
      }

      if (!data.campaignGoal) {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Campaign goal is required for brand inquiries",
          path: ["campaignGoal"]
        });
      }
    }

    if (data.inquiryType === "influencer") {
      if (!data.socialHandle) {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Social profile is required for influencer inquiries",
          path: ["socialHandle"]
        });
      }

      if (!data.contentCategory) {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Content category is required for influencer inquiries",
          path: ["contentCategory"]
        });
      }
    }
  });

export type LeadInput = z.input<typeof leadSchema>;
export type LeadPayload = z.output<typeof leadSchema>;
