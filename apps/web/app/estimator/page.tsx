"use client";

import React, { useState } from "react";

import { ComparisonTable } from "@/components/estimator/ComparisonTable";
import { EstimateChart } from "@/components/estimator/EstimateChart";
import { EstimateHistory } from "@/components/estimator/EstimateHistory";
import { EstimatorForm } from "@/components/estimator/EstimatorForm";
import { PredictionResult } from "@/components/estimator/PredictionResult";
import { useEstimateHistory } from "@/hooks/useEstimateHistory";
import { EstimateResponse } from "@/lib/api/estimator";

export default function EstimatorPage() {
  const [result, setResult] = useState<EstimateResponse | null>(null);
  const { records, selectedIds, selectedRecords, addEstimate, removeEstimate, clearHistory, toggleSelected } = useEstimateHistory();

  function handleResult(nextResult: EstimateResponse) {
    setResult(nextResult);
    addEstimate(nextResult);
  }

  return (
    <div className="space-y-8">
      <section className="portal-card p-8 md:p-10">
        <p className="text-sm font-black uppercase tracking-[0.32em] text-clay">Property Value Estimator</p>
        <h1 className="mt-3 font-display text-5xl italic tracking-tight md:text-6xl">Submit property features and price the scenario.</h1>
        <p className="mt-5 max-w-3xl leading-8 text-ink/70">The browser validates the model fields, the Python estimator backend confirms the payload, and the model API returns a live regression prediction.</p>
      </section>
      <section className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <EstimatorForm onResult={handleResult} />
        <PredictionResult result={result} />
      </section>
      <section className="grid gap-8 xl:grid-cols-[0.95fr_1.05fr]">
        <EstimateHistory records={records} selectedIds={selectedIds} onToggleSelected={toggleSelected} onRemove={removeEstimate} onClear={clearHistory} />
        <EstimateChart latestResult={result} selectedRecords={selectedRecords} />
      </section>
      <ComparisonTable records={selectedRecords} />
    </div>
  );
}
