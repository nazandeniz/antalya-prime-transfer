export type AnalyticsEvent = "generate_lead" | "contact_click" | "form_submit";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (command: string, eventName: string, parameters?: Record<string, string | number | boolean>) => void;
  }
}

export function trackEvent(
  eventName: AnalyticsEvent,
  parameters: Record<string, string | number | boolean> = {},
) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", eventName, parameters);
  }
}
