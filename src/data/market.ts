/**
 * SAMPLE MARKET DATA — illustrative figures only, not real statistics.
 * Replace with figures from a market data source before launch.
 */
export const marketGlance = [
  { label: "Average listing price", value: 1285000, format: "currency" as const },
  { label: "Active listings", value: 742, format: "number" as const },
  { label: "Average sale price", value: 1198000, format: "currency" as const },
];

export const medianPriceTrend = [
  { month: "Jan", price: 1150000 },
  { month: "Feb", price: 1162000 },
  { month: "Mar", price: 1178000 },
  { month: "Apr", price: 1205000 },
  { month: "May", price: 1224000 },
  { month: "Jun", price: 1236000 },
  { month: "Jul", price: 1229000 },
  { month: "Aug", price: 1215000 },
  { month: "Sep", price: 1196000 },
  { month: "Oct", price: 1203000 },
  { month: "Nov", price: 1211000 },
  { month: "Dec", price: 1198000 },
];

export const propertyTypeMix = [
  { type: "Detached", share: 58 },
  { type: "Semi-detached", share: 14 },
  { type: "Townhomes", share: 17 },
  { type: "Condos", share: 11 },
];

export const priceRangeMix = [
  { range: "Under $800K", listings: 118 },
  { range: "$800K-$1.1M", listings: 236 },
  { range: "$1.1M-$1.5M", listings: 204 },
  { range: "$1.5M-$2M", listings: 112 },
  { range: "$2M+", listings: 72 },
];
