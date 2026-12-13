export type AnalyticsEvent = "whatsapp_click" | "phone_click" | "lead_submit" | "part_submit";

type PlausibleFn = (event: string, options?: { props?: Record<string, string> }) => void;
type GtagFn = (command: "event", event: string, params?: Record<string, string>) => void;

declare global {
  interface Window {
    plausible?: PlausibleFn;
    gtag?: GtagFn;
  }
}

/** Envia o evento para Plausible ou GA4 (o que estiver configurado), sempre com a página de origem. */
export function track(event: AnalyticsEvent, page?: string): void {
  if (typeof window === "undefined") return;
  const origin = page ?? window.location.pathname;
  window.plausible?.(event, { props: { page: origin } });
  window.gtag?.("event", event, { page: origin });
}
