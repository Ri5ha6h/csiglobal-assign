"use client";

import React from "react";

import { EstimateRecord } from "@/hooks/useEstimateHistory";
import { featureFields } from "@/lib/housing-schema";
import { formatCurrency, formatDateTime, formatNumber } from "@/lib/format";

export function ComparisonTable({ records }: { records: EstimateRecord[] }) {
  return (
    <section className="portal-card p-6 md:p-8">
      <p className="text-sm font-black uppercase tracking-[0.3em] text-moss">Side-by-side</p>
      <h2 className="mt-3 font-display text-4xl italic">Property comparison</h2>
      <p className="mt-3 leading-7 text-ink/70">Selected estimates are compared across every model feature and the returned predicted price.</p>

      {records.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-ink/20 bg-white/45 p-6 text-sm font-semibold text-ink/65">Select history items to compare their submitted features.</div>
      ) : (
        <div className="mt-8 overflow-x-auto rounded-2xl border border-ink/10">
          <table className="min-w-[760px] w-full text-left text-sm">
            <caption className="sr-only">Selected estimate comparison</caption>
            <thead>
              <tr className="border-b border-ink/10 bg-moss/10">
                <th className="px-4 py-3 font-black" scope="col">Metric</th>
                {records.map((record, index) => (
                  <th className="px-4 py-3 font-black" scope="col" key={record.id}>Property {index + 1}<span className="block text-xs font-semibold text-ink/55">{formatDateTime(record.createdAt)}</span></th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-ink/10">
                <th className="bg-white/45 px-4 py-3 font-bold" scope="row">Predicted price</th>
                {records.map((record) => <td className="px-4 py-3 font-black text-moss" key={record.id}>{formatCurrency(record.predicted_price)}</td>)}
              </tr>
              {featureFields.map((field) => (
                <tr className="border-b border-ink/10 last:border-b-0" key={field.name}>
                  <th className="bg-white/45 px-4 py-3 font-bold" scope="row">{field.label}</th>
                  {records.map((record) => <td className="px-4 py-3 font-semibold" key={record.id}>{formatNumber(record.input[field.name])}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
