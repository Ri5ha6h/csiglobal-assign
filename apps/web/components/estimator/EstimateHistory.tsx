"use client";

import React from "react";

import { EstimateRecord } from "@/hooks/useEstimateHistory";
import { formatCurrency, formatDateTime, formatNumber } from "@/lib/format";

type EstimateHistoryProps = {
  records: EstimateRecord[];
  selectedIds: string[];
  onToggleSelected: (id: string) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
};

export function EstimateHistory({ records, selectedIds, onToggleSelected, onRemove, onClear }: EstimateHistoryProps) {
  return (
    <section className="portal-card p-6 md:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.3em] text-moss">Saved estimates</p>
          <h2 className="mt-3 font-display text-4xl italic">History for comparison</h2>
          <p className="mt-3 leading-7 text-ink/70">Recent predictions persist in this browser and can be selected for side-by-side review.</p>
        </div>
        <button className="rounded-full border border-ink/15 px-4 py-2 text-sm font-black transition hover:border-clay hover:text-clay disabled:opacity-50" type="button" onClick={onClear} disabled={records.length === 0}>
          Clear history
        </button>
      </div>

      {records.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-ink/20 bg-white/45 p-6 text-sm font-semibold text-ink/65">
          Submit a property to start building an estimate history.
        </div>
      ) : (
        <ul className="mt-8 grid gap-4">
          {records.map((record) => {
            const isSelected = selectedIds.includes(record.id);
            return (
              <li className="rounded-3xl border border-ink/10 bg-white/55 p-5" key={record.id}>
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.24em] text-ink/50">{formatDateTime(record.createdAt)}</p>
                    <p className="mt-2 font-display text-3xl italic text-ink">{formatCurrency(record.predicted_price)}</p>
                    <p className="mt-2 text-sm font-semibold text-ink/65">
                      {formatNumber(record.input.square_footage, 0)} sq ft / {record.input.bedrooms} beds / {record.input.bathrooms} baths / school {record.input.school_rating}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <button
                      className={`rounded-full px-4 py-2 text-sm font-black transition ${isSelected ? "bg-moss text-paper" : "border border-ink/15 text-ink hover:border-moss hover:text-moss"}`}
                      type="button"
                      onClick={() => onToggleSelected(record.id)}
                      aria-pressed={isSelected}
                    >
                      {isSelected ? "Selected" : "Compare"}
                    </button>
                    <button className="rounded-full border border-ink/15 px-4 py-2 text-sm font-black text-ink/70 transition hover:border-clay hover:text-clay" type="button" onClick={() => onRemove(record.id)}>
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
