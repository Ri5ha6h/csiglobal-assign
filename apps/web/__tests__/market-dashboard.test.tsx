import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import React from "react";
import { describe, expect, it } from "vitest";

import { MarketDashboard } from "@/components/market/MarketDashboard";
import { MarketSummary, PropertyRow } from "@/lib/api/market";

const rows: PropertyRow[] = [
  { id: 1, squareFootage: 1250, bedrooms: 2, bathrooms: 1, yearBuilt: 1985, lotSize: 5000, distanceToCityCenter: 5.2, schoolRating: 7.1, price: 185000 },
  { id: 2, squareFootage: 2400, bedrooms: 4, bathrooms: 3, yearBuilt: 2010, lotSize: 10500, distanceToCityCenter: 2.1, schoolRating: 9.1, price: 410000 },
  { id: 3, squareFootage: 1780, bedrooms: 3, bathrooms: 2, yearBuilt: 2002, lotSize: 7200, distanceToCityCenter: 4.4, schoolRating: 8.0, price: 295000 }
];

const summary: MarketSummary = {
  totalProperties: rows.length,
  averagePrice: 296666,
  minPrice: 185000,
  maxPrice: 410000,
  averageSquareFootage: 1810,
  averageDistanceToCityCenter: 3.9,
  averageSchoolRating: 8.1,
  bedroomSegments: {},
  bathroomSegments: {},
  schoolRatingSegments: {}
};

describe("market dashboard", () => {
  it("renders dashboard cards, filters, and property rows", () => {
    render(<MarketDashboard initialSummary={summary} initialRows={rows} />);

    expect(screen.getByText("Properties")).toBeInTheDocument();
    expect(screen.getByText("Average price")).toBeInTheDocument();
    expect(screen.getByRole("combobox", { name: /minimum bedrooms/i })).toBeInTheDocument();
    expect(screen.getByText("#2")).toBeInTheDocument();
  });

  it("filters the table and summary by selected segment", async () => {
    const user = userEvent.setup();
    render(<MarketDashboard initialSummary={summary} initialRows={rows} />);

    await user.selectOptions(screen.getByRole("combobox", { name: /minimum bedrooms/i }), "4");

    expect(screen.getByText("1 matching properties")).toBeInTheDocument();
    expect(screen.getByText("#2")).toBeInTheDocument();
    expect(screen.queryByText("#1")).not.toBeInTheDocument();
  });

  it("sorts property rows by selected table controls", async () => {
    const user = userEvent.setup();
    render(<MarketDashboard initialSummary={summary} initialRows={rows} />);

    await user.selectOptions(screen.getByRole("combobox", { name: /sort direction/i }), "asc");
    const table = screen.getByRole("table");
    const bodyRows = within(table).getAllByRole("row").slice(1);

    expect(within(bodyRows[0]).getByText("#1")).toBeInTheDocument();
  });
});
