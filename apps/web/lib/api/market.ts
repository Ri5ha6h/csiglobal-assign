export type MarketSummary = {
  totalProperties: number;
  averagePrice: number;
  minPrice: number;
  maxPrice: number;
  averageSquareFootage: number;
  averageDistanceToCityCenter: number;
  averageSchoolRating: number;
  bedroomSegments: Record<string, number>;
  bathroomSegments: Record<string, number>;
  schoolRatingSegments: Record<string, number>;
};

export type PropertyRow = {
  id: number;
  squareFootage: number;
  bedrooms: number;
  bathrooms: number;
  yearBuilt: number;
  lotSize: number;
  distanceToCityCenter: number;
  schoolRating: number;
  price: number;
};

export type MarketFilters = {
  minBedrooms?: number;
  minBathrooms?: number;
  minSchoolRating?: number;
  maxDistance?: number;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: keyof PropertyRow;
  sortDirection?: "asc" | "desc";
  limit?: number;
};

const marketApiUrl = process.env.MARKET_API_URL ?? process.env.NEXT_PUBLIC_MARKET_API_URL ?? "http://localhost:8080";

const emptySummary: MarketSummary = {
  totalProperties: 0,
  averagePrice: 0,
  minPrice: 0,
  maxPrice: 0,
  averageSquareFootage: 0,
  averageDistanceToCityCenter: 0,
  averageSchoolRating: 0,
  bedroomSegments: {},
  bathroomSegments: {},
  schoolRatingSegments: {}
};

export function getEmptyMarketSummary() {
  return emptySummary;
}

function buildUrl(path: string, filters?: MarketFilters) {
  const url = new URL(path, marketApiUrl);
  Object.entries(filters ?? {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      url.searchParams.set(key, String(value));
    }
  });
  return url;
}

async function fetchJson<T>(path: string, filters?: MarketFilters): Promise<T> {
  const response = await fetch(buildUrl(path, filters), { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Market API request failed with status ${response.status}`);
  }
  return response.json() as Promise<T>;
}

export async function fetchMarketSummary(filters?: MarketFilters) {
  return fetchJson<MarketSummary>("/market/summary", filters);
}

export async function fetchMarketProperties(filters?: MarketFilters) {
  return fetchJson<PropertyRow[]>("/market/properties", filters);
}
