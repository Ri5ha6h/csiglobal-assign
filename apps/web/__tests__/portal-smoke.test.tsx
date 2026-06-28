import { render, screen } from "@testing-library/react";
import React from "react";
import { describe, expect, it, vi } from "vitest";

import EstimatorPage from "@/app/estimator/page";
import HomePage from "@/app/page";
import { Providers } from "@/app/providers";
import { MarketDashboard } from "@/components/market/MarketDashboard";
import { MarketSummary, PropertyRow } from "@/lib/api/market";

vi.mock("@/hooks/useEstimateHistory", () => ({
  useEstimateHistory: () => ({
    records: [],
    selectedIds: [],
    selectedRecords: [],
    addEstimate: vi.fn(),
    removeEstimate: vi.fn(),
    clearHistory: vi.fn(),
    toggleSelected: vi.fn()
  })
}));

const rows: PropertyRow[] = [
  { id: 1, squareFootage: 1250, bedrooms: 2, bathrooms: 1, yearBuilt: 1985, lotSize: 5000, distanceToCityCenter: 5.2, schoolRating: 7.1, price: 185000 }
];

const summary: MarketSummary = {
  totalProperties: 1,
  averagePrice: 185000,
  minPrice: 185000,
  maxPrice: 185000,
  averageSquareFootage: 1250,
  averageDistanceToCityCenter: 5.2,
  averageSchoolRating: 7.1,
  bedroomSegments: { "2": 1 },
  bathroomSegments: { "1.0": 1 },
  schoolRatingSegments: { "7": 1 }
};

describe("portal smoke navigation", () => {
  it("renders home navigation links for the two applications", () => {
    render(<HomePage />);

    expect(screen.getByRole("link", { name: /try the estimator/i })).toHaveAttribute("href", "/estimator");
    expect(screen.getByRole("link", { name: /open market dashboard/i })).toHaveAttribute("href", "/market");
    expect(screen.getByText(/service health/i)).toBeInTheDocument();
  });

  it("renders the estimator route entry point", () => {
    render(
      <Providers>
        <EstimatorPage />
      </Providers>
    );

    expect(screen.getByRole("heading", { name: /submit property features/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /generate estimate/i })).toBeInTheDocument();
  });

  it("renders the market dashboard route content", () => {
    render(<MarketDashboard initialSummary={summary} initialRows={rows} />);

    expect(screen.getByText("Properties")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /price a hypothetical market property/i })).toBeInTheDocument();
    expect(screen.getByText("#1")).toBeInTheDocument();
  });
});
