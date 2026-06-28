import React from "react";

import { ServiceStatus } from "@/components/layout/ServiceStatus";
import { Button, Card } from "@/components/ui";

const services = [
  ["Model API", "FastAPI service trains the regression model and exposes /predict, /model-info, and Swagger."],
  ["Estimator API", "Python facade validates estimator submissions before calling the model."],
  ["Web Portal", "Next.js App Router demonstrates the estimator and market applications."],
  ["Market API", "Spring service powers market analytics, what-if predictions, and exports."]
];

export default function HomePage() {
  return (
    <div className="space-y-8">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <Card as="section" className="overflow-hidden p-8 md:p-12">
          <p className="mb-4 text-sm font-black uppercase tracking-[0.36em] text-clay">Full-stack assignment</p>
          <h1 className="max-w-3xl font-display text-5xl italic leading-tight tracking-tight text-ink md:text-7xl">
            Two housing applications, one reviewable portal.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/75">
            This monorepo connects a trained model API to a Python-backed property value estimator and a Java-backed market analysis dashboard for a focused interview demo.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/estimator">Try the estimator</Button>
            <Button href="/market" variant="secondary">Open market dashboard</Button>
          </div>
        </Card>
        <section className="grid gap-4" aria-label="Service responsibilities">
          {services.map(([title, description]) => (
            <Card as="article" className="p-6" key={title}>
              <h2 className="font-display text-2xl italic">{title}</h2>
              <p className="mt-2 leading-7 text-ink/70">{description}</p>
            </Card>
          ))}
        </section>
      </div>
      <ServiceStatus />
    </div>
  );
}
