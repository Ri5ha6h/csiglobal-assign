"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import React from "react";
import { useForm } from "react-hook-form";

import { EstimateResponse, requestEstimate } from "@/lib/api/estimator";
import { defaultHousingFeatures, featureFields, HousingFeatures, housingFeaturesSchema } from "@/lib/housing-schema";

export function EstimatorForm({ onResult }: { onResult: (result: EstimateResponse) => void }) {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<HousingFeatures>({
    resolver: zodResolver(housingFeaturesSchema),
    defaultValues: defaultHousingFeatures,
    mode: "onBlur"
  });

  const mutation = useMutation({
    mutationFn: requestEstimate,
    onSuccess: onResult
  });

  return (
    <form className="portal-card p-6 md:p-8" onSubmit={handleSubmit((values) => mutation.mutate(values))} noValidate>
      <div className="mb-8">
        <p className="text-sm font-black uppercase tracking-[0.3em] text-moss">Property inputs</p>
        <h2 className="mt-3 font-display text-4xl italic">Estimate a home value</h2>
        <p className="mt-3 leading-7 text-ink/70">All seven fields match the CSV-backed model contract used by the model API.</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {featureFields.map((field) => (
          <label className="field-label" key={field.name}>
            <span>{field.label}</span>
            <input className="field-input" type="number" step={field.step} aria-describedby={`${field.name}-helper ${field.name}-error`} {...register(field.name)} />
            <span id={`${field.name}-helper`} className="text-xs font-medium text-ink/55">{field.helper}</span>
            {errors[field.name] ? (
              <span id={`${field.name}-error`} className="error-text" role="alert">{errors[field.name]?.message}</span>
            ) : null}
          </label>
        ))}
      </div>
      {mutation.error ? (
        <div className="mt-6 rounded-2xl border border-clay/30 bg-clay/10 p-4 text-sm font-semibold text-[#8a321e]" role="alert">
          {mutation.error.message}
        </div>
      ) : null}
      <button
        className="mt-8 w-full rounded-full bg-ink px-6 py-3 font-black text-paper transition hover:bg-moss focus:outline-none focus:ring-4 focus:ring-moss/25 disabled:cursor-not-allowed disabled:opacity-65"
        type="submit"
        disabled={mutation.isPending}
      >
        {mutation.isPending ? "Requesting prediction..." : "Generate estimate"}
      </button>
    </form>
  );
}
