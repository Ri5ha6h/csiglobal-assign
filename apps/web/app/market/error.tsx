"use client";

import React from "react";
import { Button } from "@/components/ui";

export default function MarketError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <section className="portal-card p-8" role="alert">
      <p className="text-sm font-black uppercase tracking-[0.32em] text-clay">Market dashboard unavailable</p>
      <h1 className="mt-3 font-display text-4xl italic">The Java market service did not respond.</h1>
      <p className="mt-4 max-w-2xl text-ink/70">{error.message}</p>
      <Button className="mt-6" type="button" onClick={reset}>
        Try again
      </Button>
    </section>
  );
}
