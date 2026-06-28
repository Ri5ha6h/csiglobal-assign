"use client";

import { useMemo, useState } from "react";
import React from "react";

import { formatCurrency, formatNumber } from "@/lib/format";
import { MarketFilters, PropertyRow } from "@/lib/api/market";

type Props = {
  rows: PropertyRow[];
  filters: MarketFilters;
};

type SortKey = "price" | "squareFootage" | "schoolRating" | "distanceToCityCenter";

export function filterRows(rows: PropertyRow[], filters: MarketFilters) {
  return rows.filter((row) => {
    return (filters.minBedrooms === undefined || row.bedrooms >= filters.minBedrooms)
      && (filters.minBathrooms === undefined || row.bathrooms >= filters.minBathrooms)
      && (filters.minSchoolRating === undefined || row.schoolRating >= filters.minSchoolRating)
      && (filters.maxDistance === undefined || row.distanceToCityCenter <= filters.maxDistance)
      && (filters.minPrice === undefined || row.price >= filters.minPrice)
      && (filters.maxPrice === undefined || row.price <= filters.maxPrice);
  });
}

export function sortRows(rows: PropertyRow[], sortBy: SortKey, direction: "asc" | "desc") {
  const multiplier = direction === "asc" ? 1 : -1;
  return [...rows].sort((first, second) => (first[sortBy] - second[sortBy]) * multiplier);
}

export function PropertyTable({ rows, filters }: Props) {
  const [sortBy, setSortBy] = useState<SortKey>("price");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
  const visibleRows = useMemo(() => sortRows(filterRows(rows, filters), sortBy, sortDirection), [filters, rows, sortBy, sortDirection]);

  return (
    <section className="portal-card overflow-hidden" aria-label="Property rows">
      <div className="flex flex-col gap-4 border-b border-ink/10 p-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.28em] text-clay">Property table</p>
          <h2 className="mt-2 font-display text-3xl italic">{visibleRows.length} matching properties</h2>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="field-label">
            Sort by
            <select className="field-input" aria-label="Sort properties by" value={sortBy} onChange={(event) => setSortBy(event.target.value as SortKey)}>
              <option value="price">Price</option>
              <option value="squareFootage">Square footage</option>
              <option value="schoolRating">School rating</option>
              <option value="distanceToCityCenter">Distance</option>
            </select>
          </label>
          <label className="field-label">
            Direction
            <select className="field-input" aria-label="Sort direction" value={sortDirection} onChange={(event) => setSortDirection(event.target.value as "asc" | "desc")}>
              <option value="desc">High to low</option>
              <option value="asc">Low to high</option>
            </select>
          </label>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-[820px] w-full border-collapse text-left text-sm">
          <thead className="bg-moss/10 text-xs uppercase tracking-[0.2em] text-ink/70">
            <tr>
              <th className="px-5 py-3">ID</th>
              <th className="px-5 py-3">Price</th>
              <th className="px-5 py-3">Size</th>
              <th className="px-5 py-3">Beds / Baths</th>
              <th className="px-5 py-3">Built</th>
              <th className="px-5 py-3">Distance</th>
              <th className="px-5 py-3">School</th>
            </tr>
          </thead>
          <tbody>
            {visibleRows.map((row) => (
              <tr className="border-t border-ink/10" key={row.id}>
                <td className="px-5 py-4 font-black">#{row.id}</td>
                <td className="px-5 py-4 font-black text-moss">{formatCurrency(row.price)}</td>
                <td className="px-5 py-4">{formatNumber(row.squareFootage, 0)} sqft</td>
                <td className="px-5 py-4">{row.bedrooms} / {formatNumber(row.bathrooms, 1)}</td>
                <td className="px-5 py-4">{row.yearBuilt}</td>
                <td className="px-5 py-4">{formatNumber(row.distanceToCityCenter, 1)} mi</td>
                <td className="px-5 py-4">{formatNumber(row.schoolRating, 1)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
