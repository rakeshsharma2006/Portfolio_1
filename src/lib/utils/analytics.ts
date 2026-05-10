type AnalyticsValue = string | number | boolean;

declare global {
  interface Window {
    va?: (event: "event", data: { name: string } & Record<string, AnalyticsValue>) => void;
  }
}

export function trackEvent(name: string, properties: Record<string, AnalyticsValue> = {}) {
  if (typeof window === "undefined") return;

  if (window.va) {
    window.va("event", { name, ...properties });
  }
}
