import { siteConfig } from "./siteConfig";

/* =========================================================
   SETTINGS: change these to your own details
   ========================================================= */
export const CONFIG = {
  phoneDisplay: siteConfig.phoneDisplay, // how the number looks on the page
  phoneDial: siteConfig.phoneDial, // number used for click-to-call (no spaces)
  popupDelayMs: 0, // popup shows immediately on page load (ms)
  showPopupOnLoad: true,
  searchAnimationMs: 2800, // how long the "searching fares" animation runs

  // Google Ads: set your tag ID (e.g. "AW-123456789") and conversion label to enable tracking
  googleAdsId: "", // e.g. "AW-XXXXXXXXX"
  googleAdsConversion: "AW-XXXXXXXXX/YYYYYYYYYYY",

  // Published sample fare formula (one-way, economy, per person, USD):
  //   base + miles * perMile, never below minFare
  pricing: {
    base: 40,
    perMile: 0.085,
    minFare: 79,
    roundTripFactor: 1.8, // round-trip = one-way x this
    cabin: { Economy: 1, "Premium Economy": 1.6, Business: 3.2, First: 4.5 },
  },
};
