"use client";

import React, { useState } from "react";

import { getMarketExportUrl, MarketFilters } from "@/lib/api/market";

type Props = {
  filters: MarketFilters;
};

export function ExportActions({ filters }: Props) {
  const [activeFormat, setActiveFormat] = useState<"csv" | "pdf" | null>(null);
  const csvUrl = getMarketExportUrl("csv", filters);
  const pdfUrl = getMarketExportUrl("pdf", filters);

  function track(format: "csv" | "pdf") {
    setActiveFormat(format);
    window.setTimeout(() => setActiveFormat(null), 900);
  }

  return (
    <section className="portal-card p-6" aria-label="Market exports">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.28em] text-clay">Exports</p>
          <h2 className="mt-2 font-display text-3xl italic">Download the active segment</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-ink/70">CSV and PDF links include the current filters so backend-generated files match the dashboard segment.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a className="rounded-full border border-ink/15 px-5 py-3 text-center text-sm font-black text-ink transition hover:bg-ink hover:text-paper" href={csvUrl} onClick={() => track("csv")}>
            {activeFormat === "csv" ? "Preparing CSV..." : "Download CSV"}
          </a>
          <a className="rounded-full bg-clay px-5 py-3 text-center text-sm font-black text-paper transition hover:bg-moss" href={pdfUrl} onClick={() => track("pdf")}>
            {activeFormat === "pdf" ? "Preparing PDF..." : "Download PDF"}
          </a>
        </div>
      </div>
    </section>
  );
}
