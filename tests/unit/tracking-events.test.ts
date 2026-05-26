import { describe, expect, it } from "vitest";
import { analyticsEvents } from "@/lib/analytics/events";
import { conversionTrackingPlan } from "@/config/tracking";

describe("tracking taxonomy", () => {
  it("keeps primary conversion aligned with lead submission event", () => {
    expect(conversionTrackingPlan.primary.eventName).toBe(analyticsEvents.leadSubmitted);
  });

  it("keeps influencer registration as a distinct secondary conversion", () => {
    expect(conversionTrackingPlan.secondary.eventName).toBe(
      analyticsEvents.influencerRegistrationSubmitted
    );
  });

  it("includes interactive module events as micro conversions", () => {
    expect(conversionTrackingPlan.microConversions).toContain(analyticsEvents.simulatorInteracted);
    expect(conversionTrackingPlan.microConversions).toContain(analyticsEvents.trendLabInteracted);
  });
});
