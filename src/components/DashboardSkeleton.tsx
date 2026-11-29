export function DashboardSkeleton() {
  return (
    <div className="space-y-8" aria-busy="true" aria-label="Loading weather data">
      {/* Current Weather Skeleton */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-4">
            <div className="h-3.5 w-48 rounded bg-slate-200" />
            <div className="h-8 w-64 rounded bg-slate-200" />
            <div className="flex items-center gap-4 pt-2">
              <div className="h-14 w-14 rounded-xl bg-slate-200" />
              <div className="h-12 w-28 rounded bg-slate-200" />
              <div className="space-y-2 border-l border-slate-200 pl-4">
                <div className="h-4 w-32 rounded bg-slate-200" />
                <div className="h-3.5 w-44 rounded bg-slate-100" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-5 border-t border-slate-200 pt-6 sm:grid-cols-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className="min-w-[100px] space-y-2">
                <div className="h-3 w-16 rounded bg-slate-100" />
                <div className="h-6 w-20 rounded bg-slate-200" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 7-day Forecast Skeleton */}
      <div>
        <div className="mb-4 h-6 w-44 rounded bg-slate-200" />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7">
          {Array.from({ length: 7 }).map((_, idx) => (
            <div
              key={idx}
              className="flex h-44 flex-col justify-between rounded-xl border border-slate-200 bg-white p-4"
            >
              <div className="space-y-2">
                <div className="h-4 w-20 rounded bg-slate-200" />
                <div className="h-3 w-14 rounded bg-slate-100" />
              </div>
              <div className="h-7 w-7 rounded bg-slate-200" />
              <div className="space-y-2 border-t border-slate-100 pt-3">
                <div className="h-4 w-full rounded bg-slate-200" />
                <div className="h-3 w-16 rounded bg-slate-100" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Charts Skeleton */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="h-72 rounded-xl border border-slate-200 bg-white p-6">
          <div className="h-5 w-48 rounded bg-slate-200" />
          <div className="mt-6 h-48 w-full rounded bg-slate-100" />
        </div>
        <div className="h-72 rounded-xl border border-slate-200 bg-white p-6">
          <div className="h-5 w-48 rounded bg-slate-200" />
          <div className="mt-6 h-48 w-full rounded bg-slate-100" />
        </div>
      </div>
    </div>
  );
}
