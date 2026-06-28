import React from "react";

import { Button, Card } from "@/components/ui";

export default function NotFound() {
  return (
    <Card as="section" className="mx-auto max-w-3xl overflow-hidden p-8 text-center md:p-12">
      <p className="text-sm font-black uppercase tracking-[0.34em] text-clay">404</p>
      <h1 className="mt-4 font-display text-5xl italic tracking-tight text-ink md:text-7xl">This housing route is off market.</h1>
      <p className="mx-auto mt-5 max-w-2xl leading-8 text-ink/70">
        The portal could not find that page. Return to the demo overview or jump into one of the assignment applications.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button href="/">Back to overview</Button>
        <Button href="/estimator" variant="secondary">Open estimator</Button>
        <Button href="/market" variant="secondary">Open market</Button>
      </div>
    </Card>
  );
}
