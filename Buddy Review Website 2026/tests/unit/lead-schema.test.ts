import { describe, expect, it } from "vitest";
import { leadSchema } from "@/features/contact/schemas/lead.schema";

const baseLead = {
  audienceType: "brand",
  consentToContact: true,
  email: "marketing@example.com",
  locale: "th",
  message: "We want to plan a creator campaign for a product launch.",
  name: "Marketing Manager"
} as const;

describe("leadSchema", () => {
  it("accepts a valid brand campaign inquiry", () => {
    const result = leadSchema.safeParse({
      ...baseLead,
      campaignGoal: "Awareness and qualified traffic",
      company: "Example Brand",
      inquiryType: "brand"
    });

    expect(result.success).toBe(true);
    expect(result.success ? result.data.conversionType : null).toBe("brand_campaign_brief");
  });

  it("requires company and campaign goal for brand inquiries", () => {
    const result = leadSchema.safeParse({
      ...baseLead,
      inquiryType: "brand"
    });

    expect(result.success).toBe(false);
    expect(result.success ? [] : result.error.flatten().fieldErrors.company).toContain(
      "Company is required for brand inquiries"
    );
    expect(result.success ? [] : result.error.flatten().fieldErrors.campaignGoal).toContain(
      "Campaign goal is required for brand inquiries"
    );
  });

  it("accepts a valid influencer registration inquiry", () => {
    const result = leadSchema.safeParse({
      ...baseLead,
      audienceType: "influencer",
      contentCategory: "Beauty and lifestyle",
      conversionType: "influencer_registration",
      inquiryType: "influencer",
      socialHandle: "@creator"
    });

    expect(result.success).toBe(true);
  });

  it("requires consent before submission", () => {
    const result = leadSchema.safeParse({
      ...baseLead,
      campaignGoal: "Lead generation",
      company: "Example Brand",
      consentToContact: false,
      inquiryType: "brand"
    });

    expect(result.success).toBe(false);
    expect(result.success ? [] : result.error.flatten().fieldErrors.consentToContact).toContain(
      "Consent to contact is required"
    );
  });
});
