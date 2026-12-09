export function ProductCardSkeleton({ view = 'grid' }: { view?: 'grid' | 'list' }) {
  if (view === 'list') {
    return (
      <div
        aria-busy="true"
        className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col sm:flex-row gap-4 animate-pulse"
      >
        <div className="w-full sm:w-48 h-48 bg-slate-200 rounded-lg shrink-0" />
        <div className="flex-1 space-y-3 py-1">
          <div className="h-4 bg-slate-200 rounded w-1/4" />
          <div className="h-5 bg-slate-200 rounded w-3/4" />
          <div className="h-4 bg-slate-200 rounded w-1/2" />
          <div className="h-6 bg-slate-200 rounded w-1/3 mt-4" />
          <div className="h-9 bg-slate-200 rounded-lg w-36 mt-4" />
        </div>
      </div>
    );
  }

  return (
    <div
      aria-busy="true"
      className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col gap-3 animate-pulse"
    >
      <div className="aspect-square w-full bg-slate-200 rounded-lg" />
      <div className="h-3 bg-slate-200 rounded w-1/3" />
      <div className="h-4 bg-slate-200 rounded w-full" />
      <div className="h-4 bg-slate-200 rounded w-2/3" />
      <div className="h-6 bg-slate-200 rounded w-1/2 mt-1" />
      <div className="h-9 bg-slate-200 rounded-lg w-full mt-auto" />
    </div>
  );
}
