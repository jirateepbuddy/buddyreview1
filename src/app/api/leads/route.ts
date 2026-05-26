import { NextResponse } from "next/server";
import { leadSchema } from "@/features/contact/schemas/lead.schema";
import { createLeadIntegrationPayload } from "@/features/contact/actions/submit-lead";
import { trackServerEvent } from "@/lib/analytics/track-server";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload" }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: parsed.error.flatten() }, { status: 400 });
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

  return NextResponse.json(
    {
      ok: true,
      leadId: lead.id,
      submittedAt: lead.submittedAt,
      routing: lead.routing,
      integrations: lead.integrations
    },
    { status: 202 }
  );
}
