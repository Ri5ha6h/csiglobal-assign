import React from "react";

import { formatCurrency, formatNumber } from "@/lib/format";
import { MarketSummary } from "@/lib/api/market";

type Props = {
  summary: MarketSummary;
};

export function MarketSummaryCards({ summary }: Props) {
  const cards = [
    { label: "Properties", value: formatNumber(summary.totalProperties, 0), detail: "records in segment" },
    { label: "Average price", value: formatCurrency(summary.averagePrice), detail: `${formatCurrency(summary.minPrice)} - ${formatCurrency(summary.maxPrice)}` },
    { label: "Average size", value: `${formatNumber(summary.averageSquareFootage, 0)} sqft`, detail: "livable area" },
    { label: "School rating", value: formatNumber(summary.averageSchoolRating, 1), detail: "average rating" }
  ];

  return (
    <section aria-label="Market summary" className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <article key={card.label} className="portal-card p-5">
          <p className="text-xs font-black uppercase tracking-[0.28em] text-moss">{card.label}</p>
          <p className="mt-3 font-display text-3xl italic text-ink">{card.value}</p>
          <p className="mt-2 text-sm font-semibold text-ink/60">{card.detail}</p>
        </article>
      ))}
    </section>
  );
}
