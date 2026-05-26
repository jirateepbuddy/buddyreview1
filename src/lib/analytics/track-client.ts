"use client";

import type { AnalyticsEventName, AnalyticsPayload } from "@/lib/analytics/events";

export function trackClientEvent(eventName: AnalyticsEventName, payload: AnalyticsPayload = {}) {
  if (typeof window === "undefined") {
    return;
  }

  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({
    event: eventName,
    ...payload
  });
}

declare global {
  interface Window {
    dataLayer?: AnalyticsPayload[];
  }
}
