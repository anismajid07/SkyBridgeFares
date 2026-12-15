import { CONFIG } from "./config";

/* Call tracking (Google Ads conversion) */
export function trackCall() {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "conversion", { send_to: CONFIG.googleAdsConversion });
  }
}
