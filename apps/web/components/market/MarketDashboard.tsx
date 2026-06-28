"use client";

import { useMemo, useState } from "react";
import React from "react";

import { ExportActions } from "@/components/market/ExportActions";
import { MarketFilters } from "@/components/market/MarketFilters";
import { MarketSummaryCards } from "@/components/market/MarketSummaryCards";
import { filterRows, PropertyTable } from "@/components/market/PropertyTable";
import { WhatIfTool } from "@/components/market/WhatIfTool";
import { MarketFilters as FilterState, MarketSummary, PropertyRow } from "@/lib/api/market";

type Props = {
  initialSummary: MarketSummary;
  initialRows: PropertyRow[];
};

function summarizeRows(rows: PropertyRow[], fallback: MarketSummary): MarketSummary {
  if (rows.length === 0) {
    return { ...fallback, totalProperties: 0, averagePrice: 0, minPrice: 0, maxPrice: 0, averageSquareFootage: 0, averageDistanceToCityCenter: 0, averageSchoolRating: 0 };
  }
  const sum = (selector: (row: PropertyRow) => number) => rows.reduce((total, row) => total + selector(row), 0);
  return {
    ...fallback,
    totalProperties: rows.length,
    averagePrice: sum((row) => row.price) / rows.length,
    minPrice: Math.min(...rows.map((row) => row.price)),
    maxPrice: Math.max(...rows.map((row) => row.price)),
    averageSquareFootage: sum((row) => row.squareFootage) / rows.length,
    averageDistanceToCityCenter: sum((row) => row.distanceToCityCenter) / rows.length,
    averageSchoolRating: sum((row) => row.schoolRating) / rows.length
  };
}

export function MarketDashboard({ initialSummary, initialRows }: Props) {
  const [filters, setFilters] = useState<FilterState>({});
  const filteredRows = useMemo(() => filterRows(initialRows, filters), [filters, initialRows]);
  const summary = useMemo(() => summarizeRows(filteredRows, initialSummary), [filteredRows, initialSummary]);

  return (
    <div className="space-y-6">
      <MarketSummaryCards summary={summary} />
      <MarketFilters filters={filters} onChange={setFilters} />
      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
        <WhatIfTool />
        <ExportActions filters={filters} />
      </div>
      <PropertyTable rows={initialRows} filters={filters} />
    </div>
  );
}
