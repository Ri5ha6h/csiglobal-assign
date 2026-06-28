export default function EstimatorLoading() {
  return (
    <div className="portal-card animate-pulse p-8">
      <div className="h-4 w-48 rounded-full bg-moss/20" />
      <div className="mt-6 h-12 w-3/4 rounded-full bg-ink/10" />
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {Array.from({ length: 6 }).map((_, index) => (
          <div className="h-24 rounded-2xl bg-white/50" key={index} />
        ))}
      </div>
    </div>
  );
}
