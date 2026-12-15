import { CONFIG } from "./config";

/* Airports: [code, name, latitude, longitude] */
export const AIRPORTS = [
  ["ATL","Atlanta, GA",33.64,-84.43],["LAX","Los Angeles, CA",33.94,-118.41],["ORD","Chicago O'Hare, IL",41.98,-87.90],
  ["DFW","Dallas/Fort Worth, TX",32.90,-97.04],["DEN","Denver, CO",39.86,-104.67],["JFK","New York JFK, NY",40.64,-73.78],
  ["LGA","New York LaGuardia, NY",40.78,-73.87],["EWR","Newark, NJ",40.69,-74.17],["SFO","San Francisco, CA",37.62,-122.38],
  ["SEA","Seattle, WA",47.45,-122.31],["LAS","Las Vegas, NV",36.08,-115.15],["MCO","Orlando, FL",28.43,-81.31],
  ["MIA","Miami, FL",25.80,-80.29],["FLL","Fort Lauderdale, FL",26.07,-80.15],["CLT","Charlotte, NC",35.21,-80.94],
  ["PHX","Phoenix, AZ",33.43,-112.01],["IAH","Houston Intercontinental, TX",29.99,-95.34],["HOU","Houston Hobby, TX",29.65,-95.28],
  ["BOS","Boston, MA",42.36,-71.01],["MSP","Minneapolis, MN",44.88,-93.22],["DTW","Detroit, MI",42.21,-83.35],
  ["PHL","Philadelphia, PA",39.87,-75.24],["BWI","Baltimore, MD",39.18,-76.67],["DCA","Washington Reagan, DC",38.85,-77.04],
  ["IAD","Washington Dulles, DC",38.95,-77.46],["SAN","San Diego, CA",32.73,-117.19],["TPA","Tampa, FL",27.98,-82.53],
  ["AUS","Austin, TX",30.19,-97.67],["BNA","Nashville, TN",36.12,-86.68],["SLC","Salt Lake City, UT",40.79,-111.98],
  ["PDX","Portland, OR",45.59,-122.60],["HNL","Honolulu, HI",21.32,-157.92],["MSY","New Orleans, LA",29.99,-90.26],
  ["STL","St. Louis, MO",38.75,-90.37],["RDU","Raleigh-Durham, NC",35.88,-78.79],["SAT","San Antonio, TX",29.53,-98.47],
  ["LHR","London Heathrow, UK",51.47,-0.45],["CDG","Paris, France",49.01,2.55],["FRA","Frankfurt, Germany",50.04,8.56],
  ["AMS","Amsterdam, Netherlands",52.31,4.76],["MAD","Madrid, Spain",40.47,-3.56],["FCO","Rome, Italy",41.80,12.25],
  ["DXB","Dubai, UAE",25.25,55.36],["DOH","Doha, Qatar",25.27,51.61],["IST","Istanbul, Turkey",41.26,28.74],
  ["NRT","Tokyo Narita, Japan",35.77,140.39],["HND","Tokyo Haneda, Japan",35.55,139.78],["ICN","Seoul, South Korea",37.46,126.44],
  ["HKG","Hong Kong",22.31,113.91],["SIN","Singapore",1.36,103.99],["DEL","New Delhi, India",28.56,77.10],
  ["BOM","Mumbai, India",19.09,72.87],["LHE","Lahore, Pakistan",31.52,74.40],["KHI","Karachi, Pakistan",24.91,67.16],
  ["ISB","Islamabad, Pakistan",33.55,72.83],["MNL","Manila, Philippines",14.51,121.02],["SYD","Sydney, Australia",-33.94,151.18],
  ["YYZ","Toronto, Canada",43.68,-79.63],["YVR","Vancouver, Canada",49.19,-123.18],["MEX","Mexico City, Mexico",19.44,-99.07],
  ["CUN","Cancun, Mexico",21.04,-86.87],["GRU","São Paulo, Brazil",-23.43,-46.47],["BOG","Bogotá, Colombia",4.70,-74.15],
  ["LOS","Lagos, Nigeria",6.58,3.32],
];

/* Find an airport from what the user typed, e.g. "Austin, TX (AUS)", "aus", "austin" */
export function findAirport(text) {
  const t = text.trim().toLowerCase();
  if (!t) return null;
  const code = (t.match(/\(([a-z]{3})\)/) || [])[1] || (t.length === 3 ? t : null);
  if (code) {
    const a = AIRPORTS.find((a) => a[0].toLowerCase() === code);
    if (a) return a;
  }
  return (
    AIRPORTS.find((a) => a[1].toLowerCase().startsWith(t)) ||
    AIRPORTS.find((a) => a[1].toLowerCase().includes(t)) ||
    null
  );
}

/* Autocomplete matches */
export function searchAirports(query, limit = 8) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return AIRPORTS.filter(([c, n]) => c.toLowerCase().startsWith(q) || n.toLowerCase().includes(q)).slice(0, limit);
}

/* Distance in miles between two airports */
export function milesBetween(a, b) {
  const R = 3958.8, rad = (d) => (d * Math.PI) / 180;
  const dLat = rad(b[2] - a[2]), dLon = rad(b[3] - a[3]);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a[2])) * Math.cos(rad(b[2])) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/* Estimated fare range for the whole trip (all travelers) */
export function estimateFare(from, to, { roundTrip, cabin, travelers }) {
  const p = CONFIG.pricing;
  const miles = milesBetween(from, to);
  let fare = Math.max(p.minFare, p.base + miles * p.perMile);
  if (roundTrip) fare *= p.roundTripFactor;
  fare *= p.cabin[cabin] || 1;
  fare *= travelers;
  const round5 = (n) => Math.round(n / 5) * 5;
  return { miles: Math.round(miles), low: round5(fare * p.rangeLow), high: round5(fare * p.rangeHigh) };
}
