import { NextResponse } from "next/server";

const IATA_RE = /^[A-Z]{3}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const VALID_CABINS = new Set(["1", "2", "3", "4"]);
const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes
const MAX_CACHE_ENTRIES = 500;

// Persist cache across dev hot-reloads in globalThis
const flightsCache =
  globalThis.__skybridgeFlightsCache ||
  (globalThis.__skybridgeFlightsCache = new Map());

function isValidDateString(value) {
  if (!DATE_RE.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

function normalizeFlightGroup(group) {
  const segments = Array.isArray(group?.flights) ? group.flights : [];
  if (segments.length === 0) return null;

  const first = segments[0];
  const last = segments[segments.length - 1];
  const totalDuration =
    typeof group.total_duration === "number"
      ? group.total_duration
      : segments.reduce((sum, seg) => sum + (Number(seg.duration) || 0), 0);

  return {
    airline: first?.airline || "Major Airline",
    flightNumber: first?.flight_number || "",
    logo: group?.airline_logo || first?.airline_logo || "",
    departTime: first?.departure_airport?.time || "",
    arriveTime: last?.arrival_airport?.time || "",
    stops: Math.max(0, segments.length - 1),
    durationMin: totalDuration,
    price: typeof group?.price === "number" ? group.price : null,
  };
}

function setCache(key, flights) {
  if (flightsCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = flightsCache.keys().next().value;
    if (oldestKey !== undefined) flightsCache.delete(oldestKey);
  }
  flightsCache.set(key, { flights, expiresAt: Date.now() + CACHE_TTL_MS });
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);

  const from = (searchParams.get("from") || "").trim().toUpperCase();
  const to = (searchParams.get("to") || "").trim().toUpperCase();
  const depart = (searchParams.get("depart") || "").trim();
  const ret = (searchParams.get("ret") || "").trim();
  const trip = (searchParams.get("trip") || "roundtrip").trim().toLowerCase();
  const cabin = (searchParams.get("cabin") || "1").trim();
  const adultsRaw = (searchParams.get("adults") || "1").trim();
  const adults = Number.parseInt(adultsRaw, 10);

  if (!IATA_RE.test(from) || !IATA_RE.test(to) || from === to) {
    return NextResponse.json(
      { error: "Invalid origin or destination IATA code.", fallback: true, flights: [] },
      { status: 400 }
    );
  }

  if (!isValidDateString(depart)) {
    return NextResponse.json(
      { error: "Invalid departure date.", fallback: true, flights: [] },
      { status: 400 }
    );
  }

  if (trip !== "roundtrip" && trip !== "oneway") {
    return NextResponse.json(
      { error: "Invalid trip type.", fallback: true, flights: [] },
      { status: 400 }
    );
  }

  if (trip === "roundtrip") {
    if (!isValidDateString(ret) || ret < depart) {
      return NextResponse.json(
        { error: "Invalid return date for round-trip search.", fallback: true, flights: [] },
        { status: 400 }
      );
    }
  }

  if (!VALID_CABINS.has(cabin)) {
    return NextResponse.json(
      { error: "Invalid cabin class.", fallback: true, flights: [] },
      { status: 400 }
    );
  }

  if (!Number.isInteger(adults) || adults < 1 || adults > 9) {
    return NextResponse.json(
      { error: "Invalid number of adults.", fallback: true, flights: [] },
      { status: 400 }
    );
  }

  const cacheKey = `${from}|${to}|${depart}|${trip === "roundtrip" ? ret : ""}|${trip}|${cabin}|${adults}`;
  const cachedEntry = flightsCache.get(cacheKey);
  if (cachedEntry && cachedEntry.expiresAt > Date.now()) {
    return NextResponse.json({
      cached: true,
      flights: cachedEntry.flights,
      ...(cachedEntry.flights.length === 0 ? { fallback: true } : {}),
    });
  }

  const apiKey = (process.env.SERPAPI_API_KEY || "").trim();
  if (!apiKey) {
    return NextResponse.json({ cached: false, fallback: true, flights: [] });
  }

  try {
    const serpParams = new URLSearchParams({
      engine: "google_flights",
      api_key: apiKey,
      departure_id: from,
      arrival_id: to,
      outbound_date: depart,
      type: trip === "roundtrip" ? "1" : "2",
      travel_class: cabin,
      adults: String(adults),
      currency: "USD",
      hl: "en",
      gl: "us",
    });

    if (trip === "roundtrip") {
      serpParams.set("return_date", ret);
    }

    const res = await fetch(`https://serpapi.com/search.json?${serpParams.toString()}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(12000),
    });

    if (!res.ok) {
      return NextResponse.json({ cached: false, fallback: true, flights: [] });
    }

    const data = await res.json();
    if (data?.error) {
      return NextResponse.json({ cached: false, fallback: true, flights: [] });
    }

    const combined = [
      ...(Array.isArray(data?.best_flights) ? data.best_flights : []),
      ...(Array.isArray(data?.other_flights) ? data.other_flights : []),
    ];

    const flights = combined
      .map(normalizeFlightGroup)
      .filter((f) => f && f.price !== null)
      .slice(0, 6);

    if (flights.length === 0) {
      return NextResponse.json({ cached: false, fallback: true, flights: [] });
    }

    setCache(cacheKey, flights);
    return NextResponse.json({ cached: false, flights });
  } catch {
    return NextResponse.json({ cached: false, fallback: true, flights: [] });
  }
}
