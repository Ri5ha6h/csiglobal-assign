import Link from "next/link";

const services = [
  ["Model API", "FastAPI service trains the regression model and exposes /predict."],
  ["Estimator API", "Python facade validates estimator submissions before calling the model."],
  ["Web Portal", "Next.js App Router demonstrates the estimator and future market app."],
  ["Market API", "Spring service will add market analytics in the next vertical slice."]
];

export default function HomePage() {
  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <section className="portal-card overflow-hidden p-8 md:p-12">
        <p className="mb-4 text-sm font-black uppercase tracking-[0.36em] text-clay">Full-stack assignment</p>
        <h1 className="max-w-3xl font-display text-5xl italic leading-tight tracking-tight text-ink md:text-7xl">
          Two housing applications, one reviewable portal.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/75">
          This monorepo connects a trained model API to a Python-backed property value estimator now, then leaves a clean seam for the Java market analysis backend.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link className="rounded-full bg-moss px-6 py-3 font-bold text-white shadow-soft transition hover:bg-ink focus:outline-none focus:ring-4 focus:ring-moss/25" href="/estimator">
            Try the estimator
          </Link>
          <Link className="rounded-full border border-ink/15 bg-white/50 px-6 py-3 font-bold transition hover:border-clay hover:text-clay focus:outline-none focus:ring-4 focus:ring-clay/20" href="/market">
            Preview market app
          </Link>
        </div>
      </section>
      <section className="grid gap-4">
        {services.map(([title, description]) => (
          <article className="portal-card p-6" key={title}>
            <h2 className="font-display text-2xl italic">{title}</h2>
            <p className="mt-2 leading-7 text-ink/70">{description}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
