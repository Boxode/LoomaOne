/**
 * Privacy-friendly analytics placeholder.
 * No third-party scripts, cookies, or trackers are installed by default.
 * Wire a cookieless first-party endpoint here when deploying to [DOMINIO].
 */
export interface AnalyticsEvent {
  name: "hero_prompt_weave" | "cta_web_click" | "cta_windows_click" | "pricing_toggle";
  properties?: Record<string, string | boolean>;
}

export function trackAnalyticsEvent(_event: AnalyticsEvent): void {
  // Intentionally a no-op until a privacy-preserving endpoint is configured.
  void _event;
}
