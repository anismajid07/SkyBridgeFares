export const FLIGHT_DEALS = [
  {
    id: "jfk-lax",
    from: ["JFK", "New York"],
    to: ["LAX", "Los Angeles"],
    intl: false,
    tripLabel: "Round-Trip, Taxes & Fees Included",
    carriers: [
      { name: "Delta Air Lines", price: "$449" },
      { name: "United Airlines", price: "$462" },
      { name: "American Airlines", price: "$455" },
    ],
  },
  {
    id: "ord-mia",
    from: ["ORD", "Chicago"],
    to: ["MIA", "Miami"],
    intl: false,
    tripLabel: "Round-Trip, Taxes & Fees Included",
    carriers: [
      { name: "American Airlines", price: "$238" },
      { name: "United Airlines", price: "$246" },
      { name: "Delta Air Lines", price: "$254" },
    ],
  },
  {
    id: "dfw-las",
    from: ["DFW", "Dallas"],
    to: ["LAS", "Las Vegas"],
    intl: false,
    tripLabel: "Round-Trip, Taxes & Fees Included",
    carriers: [
      { name: "American Airlines", price: "$219" },
      { name: "Delta Air Lines", price: "$229" },
      { name: "Southwest / Frontier Options", price: "$198" },
    ],
  },
  {
    id: "sfo-jfk",
    from: ["SFO", "San Francisco"],
    to: ["EWR/JFK", "New York"],
    intl: false,
    tripLabel: "Round-Trip, Taxes & Fees Included",
    carriers: [
      { name: "United Airlines", price: "$439" },
      { name: "Delta Air Lines", price: "$449" },
      { name: "JetBlue", price: "$428" },
    ],
  },
  {
    id: "jfk-lhr",
    from: ["JFK", "New York"],
    to: ["LHR", "London"],
    intl: true,
    tripLabel: "Round-Trip, Taxes & Fees Included",
    carriers: [
      { name: "British Airways", price: "$689" },
      { name: "Delta Air Lines", price: "$712" },
      { name: "United Airlines", price: "$705" },
    ],
  },
  {
    id: "lax-hnd",
    from: ["LAX", "Los Angeles"],
    to: ["HND/NRT", "Tokyo"],
    intl: true,
    tripLabel: "Round-Trip, Taxes & Fees Included",
    carriers: [
      { name: "United Airlines", price: "$845" },
      { name: "Delta Air Lines", price: "$869" },
      { name: "American Airlines", price: "$858" },
    ],
  },
];
