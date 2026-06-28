"use client";

import React from "react";

export default function MarketError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <section className="portal-card p-8" role="alert">
      <p className="text-sm font-black uppercase tracking-[0.32em] text-clay">Market dashboard unavailable</p>
      <h1 className="mt-3 font-display text-4xl italic">The Java market service did not respond.</h1>
      <p className="mt-4 max-w-2xl text-ink/70">{error.message}</p>
      <button className="mt-6 rounded-full bg-moss px-5 py-3 text-sm font-black text-white" type="button" onClick={reset}>
        Try again
      </button>
    </section>
  );
}
