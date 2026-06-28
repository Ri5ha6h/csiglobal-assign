"use client";

import React from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { EstimateRecord } from "@/hooks/useEstimateHistory";
import { EstimateResponse } from "@/lib/api/estimator";
import { formatCurrency } from "@/lib/format";

type EstimateChartProps = {
  latestResult: EstimateResponse | null;
  selectedRecords: EstimateRecord[];
};

export function EstimateChart({ latestResult, selectedRecords }: EstimateChartProps) {
  const latestPoint = latestResult ? [{ name: "Latest", price: Math.round(latestResult.predicted_price) }] : [];
  const selectedPoints = selectedRecords.map((record, index) => ({ name: `Saved ${index + 1}`, price: Math.round(record.predicted_price) }));
  const data = [...latestPoint, ...selectedPoints];

  return (
    <section className="portal-card p-6 md:p-8">
      <p className="text-sm font-black uppercase tracking-[0.3em] text-clay">Prediction chart</p>
      <h2 className="mt-3 font-display text-4xl italic">Price signals at a glance</h2>
      <p className="mt-3 leading-7 text-ink/70">Compare the latest prediction against selected historical estimates.</p>
      {data.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-ink/20 bg-white/45 p-6 text-sm font-semibold text-ink/65">Chart data appears after you submit or select estimates.</div>
      ) : (
        <div className="mt-8 h-80" data-testid="estimate-chart">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 10, left: 8, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(31, 43, 36, 0.16)" />
              <XAxis dataKey="name" tickLine={false} axisLine={false} />
              <YAxis tickFormatter={(value) => `$${Number(value) / 1000}k`} tickLine={false} axisLine={false} width={64} />
              <Tooltip formatter={(value) => formatCurrency(Number(value))} cursor={{ fill: "rgba(59, 103, 82, 0.08)" }} />
              <Bar dataKey="price" name="Predicted price" fill="rgb(59, 103, 82)" radius={[12, 12, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}
