import React from "react";

import { EstimateResponse } from "@/lib/api/estimator";

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

export function PredictionResult({ result }: { result: EstimateResponse | null }) {
  if (!result) {
    return (
      <aside className="portal-card flex h-full min-h-[24rem] flex-col justify-center p-8">
        <p className="text-sm font-black uppercase tracking-[0.3em] text-moss">Awaiting details</p>
        <h2 className="mt-4 font-display text-4xl italic">Prediction will appear here.</h2>
        <p className="mt-4 leading-7 text-ink/70">Submit a valid property to see the model price estimate and the exact features sent to the backend.</p>
      </aside>
    );
  }

  const rows = Object.entries(result.input).map(([key, value]) => [key.replaceAll("_", " "), value] as const);

  return (
    <aside className="portal-card p-8" aria-live="polite">
      <p className="text-sm font-black uppercase tracking-[0.3em] text-clay">Predicted price</p>
      <p className="mt-4 font-display text-5xl italic text-ink">{formatCurrency(result.predicted_price)}</p>
      <p className="mt-3 text-sm text-ink/60">Prediction returned through {result.model_api_url}</p>
      <div className="mt-8 overflow-hidden rounded-2xl border border-ink/10">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Submitted property features</caption>
          <tbody>
            {rows.map(([label, value]) => (
              <tr className="border-b border-ink/10 last:border-b-0" key={label}>
                <th className="bg-moss/10 px-4 py-3 font-bold capitalize text-ink/75" scope="row">{label}</th>
                <td className="px-4 py-3 font-semibold">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </aside>
  );
}
