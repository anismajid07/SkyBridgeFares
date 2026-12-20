import { FLIGHT_DEALS } from "./flightDeals";

export const DEALS_REVALIDATE_SECONDS = 259200; // 72 hours (3 days)
const DEALS_CACHE_TTL_MS = DEALS_REVALIDATE_SECONDS * 1000;

function formatIsoDate(daysFromNow) {
  const dt = new Date(Date.now() + daysFromNow * 24 * 60 * 60 * 1000);
  return dt.toISOString().split("T")[0];
}

function formatDisplayDate(date = new Date()) {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "America/New_York",
  });
}

function extractTopThreeCarriers(data) {
  const combined = [
    ...(Array.isArray(data?.best_flights) ? data.best_flights : []),
    ...(Array.isArray(data?.other_flights) ? data.other_flights : []),
  ];

  const byAirline = new Map();
  for (const group of combined) {
    const price = typeof group?.price === "number" ? group.price : null;
    const firstSeg = Array.isArray(group?.flights) ? group.flights[0] : null;
    const airline = firstSeg?.airline?.trim();
    if (!airline || price === null || price <= 0) continue;

    const existing = byAirline.get(airline);
    if (existing === undefined || price < existing) {
      byAirline.set(airline, price);
    }
  }

  return Array.from(byAirline.entries())
    .sort((a, b) => a[1] - b[1])
    .slice(0, 3)
    .map(([name, price]) => ({
      name,
      price: `$${price.toLocaleString()}`,
    }));
}

async function fetchDealForRoute(deal, outboundDate, returnDate, apiKey) {
  try {
    const params = new URLSearchParams({
      engine: "google_flights",
      api_key: apiKey,
      departure_id: deal.serpFrom,
      arrival_id: deal.serpTo,
      outbound_date: outboundDate,
      return_date: returnDate,
      type: "1",
      travel_class: "1",
      adults: "1",
      currency: "USD",
      hl: "en",
      gl: "us",
    });

    const res = await fetch(`https://serpapi.com/search.json?${params.toString()}`, {
      next: { revalidate: DEALS_REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(10000),
    });

    if (!res.ok) return deal;
    const data = await res.json();
    if (data?.error) return deal;

    const carriers = extractTopThreeCarriers(data);
    if (carriers.length === 0) return deal;

    return { ...deal, carriers };
  } catch {
    return deal;
  }
}

export async function getFlightDeals() {
  const cached = globalThis.__skybridgeDealsCache;
  if (cached && cached.expiresAt > Date.now()) {
    return { deals: cached.deals, lastUpdated: cached.lastUpdated };
  }

  const apiKey = (process.env.SERPAPI_API_KEY || "").trim();
  const lastUpdated = formatDisplayDate();

  if (!apiKey) {
    return { deals: FLIGHT_DEALS, lastUpdated };
  }

  const outboundDate = formatIsoDate(30);
  const returnDate = formatIsoDate(37);

  const deals = await Promise.all(
    FLIGHT_DEALS.map((deal) =>
      fetchDealForRoute(deal, outboundDate, returnDate, apiKey)
    )
  );

  globalThis.__skybridgeDealsCache = {
    deals,
    lastUpdated,
    expiresAt: Date.now() + DEALS_CACHE_TTL_MS,
  };

  return { deals, lastUpdated };
}
