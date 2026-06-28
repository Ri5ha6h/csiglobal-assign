"use client";

import { useState } from "react";

import { EstimatorForm } from "@/components/estimator/EstimatorForm";
import { PredictionResult } from "@/components/estimator/PredictionResult";
import { EstimateResponse } from "@/lib/api/estimator";

export default function EstimatorPage() {
  const [result, setResult] = useState<EstimateResponse | null>(null);

  return (
    <div className="space-y-8">
      <section className="portal-card p-8 md:p-10">
        <p className="text-sm font-black uppercase tracking-[0.32em] text-clay">Property Value Estimator</p>
        <h1 className="mt-3 font-display text-5xl italic tracking-tight md:text-6xl">Submit property features and price the scenario.</h1>
        <p className="mt-5 max-w-3xl leading-8 text-ink/70">The browser validates the model fields, the Python estimator backend confirms the payload, and the model API returns a live regression prediction.</p>
      </section>
      <section className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <EstimatorForm onResult={setResult} />
        <PredictionResult result={result} />
      </section>
    </div>
  );
}
