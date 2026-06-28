"use client";

import React, { FormEvent, useState } from "react";

import { defaultHousingFeatures, featureFields, housingFeaturesSchema } from "@/lib/housing-schema";
import { formatCurrency } from "@/lib/format";
import { requestWhatIfPrediction, WhatIfPrediction } from "@/lib/api/market";

type FieldErrors = Partial<Record<keyof typeof defaultHousingFeatures, string>>;

export function WhatIfTool() {
  const [values, setValues] = useState(defaultHousingFeatures);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [prediction, setPrediction] = useState<WhatIfPrediction | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setApiError(null);
    const parsed = housingFeaturesSchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        nextErrors[issue.path[0] as keyof typeof defaultHousingFeatures] = issue.message;
      }
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setIsLoading(true);
    try {
      setPrediction(await requestWhatIfPrediction(parsed.data));
    } catch (error) {
      setApiError(error instanceof Error ? error.message : "Unable to run what-if prediction.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="portal-card p-6" aria-label="Market what-if analysis">
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.28em] text-clay">What-if model</p>
          <h2 className="mt-2 font-display text-3xl italic">Price a hypothetical market property</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-ink/70">Submit the shared seven-feature contract through the Java API, which delegates prediction to the model service.</p>
        </div>
        {prediction ? <div className="rounded-3xl bg-moss/10 px-5 py-4 text-right"><p className="text-xs font-black uppercase tracking-[0.22em] text-moss">Predicted price</p><p className="mt-1 font-display text-3xl italic text-moss">{formatCurrency(prediction.predictedPrice)}</p></div> : null}
      </div>

      <form className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4" onSubmit={handleSubmit}>
        {featureFields.map((field) => (
          <label className="field-label" key={field.name}>
            {field.label}
            <input
              className="field-input"
              name={field.name}
              step={field.step}
              type="number"
              value={values[field.name]}
              onChange={(event) => setValues({ ...values, [field.name]: Number(event.target.value) })}
            />
            {errors[field.name] ? <span className="text-xs font-bold text-clay">{errors[field.name]}</span> : <span className="text-xs text-ink/50">{field.helper}</span>}
          </label>
        ))}
        <div className="flex items-end">
          <button className="w-full rounded-full bg-ink px-5 py-3 text-sm font-black text-paper transition hover:bg-moss" type="submit" disabled={isLoading}>
            {isLoading ? "Running..." : "Run what-if"}
          </button>
        </div>
      </form>
      {apiError ? <p className="mt-4 rounded-2xl border border-clay/30 bg-clay/10 p-3 text-sm font-bold text-clay">{apiError}</p> : null}
    </section>
  );
}
