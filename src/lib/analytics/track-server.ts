import type { AnalyticsEventName, AnalyticsPayload } from "@/lib/analytics/events";

export async function trackServerEvent(
  eventName: AnalyticsEventName,
  payload: AnalyticsPayload = {}
) {
  void eventName;
  void payload;
}
