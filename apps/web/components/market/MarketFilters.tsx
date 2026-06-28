"use client";

import React from "react";

import { MarketFilters as FilterState } from "@/lib/api/market";

type Props = {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
};

export function MarketFilters({ filters, onChange }: Props) {
  function update(key: keyof FilterState, rawValue: string) {
    onChange({ ...filters, [key]: rawValue === "" ? undefined : Number(rawValue) });
  }

  return (
    <section className="portal-card p-5" aria-label="Market filters">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
        <label className="field-label flex-1">
          Bedrooms
          <select className="field-input" aria-label="Minimum bedrooms" value={filters.minBedrooms ?? ""} onChange={(event) => update("minBedrooms", event.target.value)}>
            <option value="">Any bedrooms</option>
            <option value="2">2+</option>
            <option value="3">3+</option>
            <option value="4">4+</option>
          </select>
        </label>
        <label className="field-label flex-1">
          Bathrooms
          <select className="field-input" aria-label="Minimum bathrooms" value={filters.minBathrooms ?? ""} onChange={(event) => update("minBathrooms", event.target.value)}>
            <option value="">Any bathrooms</option>
            <option value="1.5">1.5+</option>
            <option value="2">2+</option>
            <option value="2.5">2.5+</option>
          </select>
        </label>
        <label className="field-label flex-1">
          School rating
          <select className="field-input" aria-label="Minimum school rating" value={filters.minSchoolRating ?? ""} onChange={(event) => update("minSchoolRating", event.target.value)}>
            <option value="">Any rating</option>
            <option value="7.5">7.5+</option>
            <option value="8">8.0+</option>
            <option value="8.5">8.5+</option>
          </select>
        </label>
        <label className="field-label flex-1">
          Distance
          <select className="field-input" aria-label="Maximum distance" value={filters.maxDistance ?? ""} onChange={(event) => update("maxDistance", event.target.value)}>
            <option value="">Any distance</option>
            <option value="3">Within 3 mi</option>
            <option value="5">Within 5 mi</option>
            <option value="7">Within 7 mi</option>
          </select>
        </label>
        <label className="field-label flex-1">
          Price
          <select className="field-input" aria-label="Maximum price" value={filters.maxPrice ?? ""} onChange={(event) => update("maxPrice", event.target.value)}>
            <option value="">Any price</option>
            <option value="250000">Up to $250k</option>
            <option value="325000">Up to $325k</option>
            <option value="400000">Up to $400k</option>
          </select>
        </label>
        <button className="rounded-full border border-ink/15 px-5 py-3 text-sm font-black text-ink transition hover:bg-ink hover:text-paper" type="button" onClick={() => onChange({})}>
          Reset filters
        </button>
      </div>
    </section>
  );
}
