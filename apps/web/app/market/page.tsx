import { MarketDashboard } from "@/components/market/MarketDashboard";
import { fetchMarketProperties, fetchMarketSummary, getEmptyMarketSummary, PropertyRow } from "@/lib/api/market";

export const dynamic = "force-dynamic";

export default async function MarketPage() {
  let summary = getEmptyMarketSummary();
  let rows: PropertyRow[] = [];
  let loadError: string | null = null;

  try {
    [summary, rows] = await Promise.all([
      fetchMarketSummary({ sortBy: "price", sortDirection: "desc", limit: 100 }),
      fetchMarketProperties({ sortBy: "price", sortDirection: "desc", limit: 100 })
    ]);
  } catch (error) {
    loadError = error instanceof Error ? error.message : "Unable to load market data.";
  }

  return (
    <div className="space-y-8">
      <section className="portal-card p-8 md:p-12">
        <p className="text-sm font-black uppercase tracking-[0.32em] text-clay">Property Market Analysis</p>
        <h1 className="mt-4 font-display text-5xl italic tracking-tight md:text-6xl">Explore segment trends from the Java market API.</h1>
        <p className="mt-5 max-w-3xl leading-8 text-ink/70">The Spring backend loads the training dataset, computes aggregate statistics, and serves sorted property rows for this dashboard slice.</p>
        {loadError ? <p className="mt-5 rounded-2xl border border-clay/30 bg-clay/10 p-4 text-sm font-bold text-clay">{loadError}</p> : null}
      </section>
      <MarketDashboard initialSummary={summary} initialRows={rows} />
    </div>
  );
}
