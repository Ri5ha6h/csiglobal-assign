"use client";

export default function EstimatorError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <section className="portal-card p-8" role="alert">
      <p className="text-sm font-black uppercase tracking-[0.32em] text-clay">Estimator route error</p>
      <h1 className="mt-4 font-display text-4xl italic">The estimator could not load.</h1>
      <p className="mt-4 leading-7 text-ink/70">{error.message}</p>
      <button className="mt-6 rounded-full bg-ink px-5 py-3 font-bold text-paper" onClick={reset} type="button">
        Try again
      </button>
    </section>
  );
}
