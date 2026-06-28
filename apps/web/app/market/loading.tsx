import React from "react";

export default function MarketLoading() {
  return (
    <div className="space-y-6" aria-label="Loading market dashboard">
      <section className="portal-card h-48 animate-pulse" />
      <section className="grid gap-4 md:grid-cols-4">
        {["one", "two", "three", "four"].map((item) => <div className="portal-card h-32 animate-pulse" key={item} />)}
      </section>
      <section className="portal-card h-80 animate-pulse" />
    </div>
  );
}
