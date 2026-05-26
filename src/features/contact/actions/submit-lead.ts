"use server";

import {
  leadSchema,
  type LeadInput,
  type LeadPayload
} from "@/features/contact/schemas/lead.schema";
import { trackServerEvent } from "@/lib/analytics/track-server";

export type LeadIntegrationPayload = {
  id: string;
  submittedAt: string;
  source: "website";
  routing: {
    inquiryType: LeadPayload["inquiryType"];
    conversionType: LeadPayload["conversionType"];
    audienceType: LeadPayload["audienceType"];
    locale: LeadPayload["locale"];
  };
  contact: {
    name: string;
    email: string;
    phone?: string;
    lineId?: string;
  };
  company?: {
    name?: string;
    jobTitle?: string;
    website?: string;
  };
  campaign?: {
    goal?: string;
    budgetRange?: string;
    timeline?: string;
    productCategory?: string;
    targetAudience?: string;
  };
  creator?: {
    socialHandle?: string;
    primaryPlatform?: string;
    contentCategory?: string;
    followerRange?: string;
    mediaKitUrl?: string;
  };
  message: string;
  consent: {
    consentToContact: true;
  };
  attribution: {
    referrer?: string;
    landingPage?: string;
    utmSource?: string;
    utmMedium?: string;
    utmCampaign?: string;
    utmTerm?: string;
    utmContent?: string;
  };
  integrations: {
    crmReady: true;
    googleSheetsReady: true;
    hubspotReady: true;
    customApiReady: true;
  };
};

function optionalValue(value?: string) {
  return value && value.length > 0 ? value : undefined;
}

export async function createLeadIntegrationPayload(
  data: LeadPayload
): Promise<LeadIntegrationPayload> {
  const submittedAt = new Date().toISOString();
  const utm = data.utm;

  return {
    id: `lead_${crypto.randomUUID()}`,
    submittedAt,
    source: "website",
    routing: {
      inquiryType: data.inquiryType,
      conversionType: data.conversionType,
      audienceType: data.audienceType,
      locale: data.locale
    },
    contact: {
      name: data.name,
      email: data.email,
      phone: optionalValue(data.phone),
      lineId: optionalValue(data.lineId)
    },
    company: {
      name: optionalValue(data.company),
      jobTitle: optionalValue(data.jobTitle),
      website: optionalValue(data.website)
    },
    campaign: {
      goal: optionalValue(data.campaignGoal),
      budgetRange: optionalValue(data.budgetRange),
      timeline: optionalValue(data.timeline),
      productCategory: optionalValue(data.productCategory),
      targetAudience: optionalValue(data.targetAudience)
    },
    creator: {
      socialHandle: optionalValue(data.socialHandle),
      primaryPlatform: optionalValue(data.primaryPlatform),
      contentCategory: optionalValue(data.contentCategory),
      followerRange: optionalValue(data.followerRange),
      mediaKitUrl: optionalValue(data.mediaKitUrl)
    },
    message: data.message,
    consent: {
      consentToContact: true
    },
    attribution: {
      referrer: optionalValue(data.referrer),
      landingPage: optionalValue(data.landingPage),
      utmSource: optionalValue(data.utmSource ?? utm?.source),
      utmMedium: optionalValue(data.utmMedium ?? utm?.medium),
      utmCampaign: optionalValue(data.utmCampaign ?? utm?.campaign),
      utmTerm: optionalValue(data.utmTerm ?? utm?.term),
      utmContent: optionalValue(data.utmContent ?? utm?.content)
    },
    integrations: {
      crmReady: true,
      googleSheetsReady: true,
      hubspotReady: true,
      customApiReady: true
    }
  };
}

export async function submitLead(input: LeadInput) {
  const parsed = leadSchema.safeParse(input);

  if (!parsed.success) {
    return {
      ok: false,
      error: "Invalid lead payload",
      fieldErrors: parsed.error.flatten().fieldErrors
    };
  }

  const lead = await createLeadIntegrationPayload(parsed.data);

  await trackServerEvent("lead_submitted", {
    audienceType: lead.routing.audienceType,
    conversionType: lead.routing.conversionType,
    inquiryType: lead.routing.inquiryType,
    locale: lead.routing.locale,
    utmSource: lead.attribution.utmSource,
    utmCampaign: lead.attribution.utmCampaign
  });

  return {
    ok: true,
    leadId: lead.id,
    submittedAt: lead.submittedAt,
    integrationTargets: lead.integrations
  };
}
