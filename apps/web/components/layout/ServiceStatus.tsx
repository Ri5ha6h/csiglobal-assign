"use client";

import React, { useEffect, useState } from "react";

type ServiceState = "checking" | "online" | "offline";

type Service = {
  name: string;
  url: string;
};

const services: Service[] = [
  { name: "Model API", url: process.env.NEXT_PUBLIC_MODEL_API_URL ?? "http://localhost:8000" },
  { name: "Estimator API", url: process.env.NEXT_PUBLIC_ESTIMATOR_API_URL ?? "http://localhost:8001" },
  { name: "Market API", url: process.env.NEXT_PUBLIC_MARKET_API_URL ?? "http://localhost:8080" }
];

function statusClassName(status: ServiceState) {
  if (status === "online") {
    return "bg-moss text-white";
  }
  if (status === "offline") {
    return "bg-clay text-white";
  }
  return "bg-gold/25 text-ink";
}

export function ServiceStatus() {
  const [statuses, setStatuses] = useState<Record<string, ServiceState>>(() =>
    Object.fromEntries(services.map((service) => [service.name, "checking" as ServiceState]))
  );

  useEffect(() => {
    const controller = new AbortController();

    services.forEach(async (service) => {
      try {
        const response = await fetch(`${service.url}/health`, { mode: "no-cors", signal: controller.signal });
        setStatuses((current) => ({ ...current, [service.name]: response.ok || response.type === "opaque" ? "online" : "offline" }));
      } catch {
        if (!controller.signal.aborted) {
          setStatuses((current) => ({ ...current, [service.name]: "offline" }));
        }
      }
    });

    return () => controller.abort();
  }, []);

  return (
    <section aria-labelledby="service-status-title" className="portal-card p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.3em] text-moss">Demo readiness</p>
          <h2 id="service-status-title" className="mt-2 font-display text-3xl italic">
            Service health
          </h2>
        </div>
        <p className="text-sm text-ink/65">Checks local Docker or dev services from the browser.</p>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {services.map((service) => {
          const status = statuses[service.name] ?? "checking";
          return (
            <div className="rounded-2xl border border-ink/10 bg-white/45 p-4" key={service.name}>
              <p className="font-bold">{service.name}</p>
              <p className="mt-1 break-all text-xs text-ink/60">{service.url}</p>
              <span className={`mt-3 inline-flex rounded-full px-3 py-1 text-xs font-black uppercase tracking-[0.18em] ${statusClassName(status)}`}>
                {status}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
