export function GitHubSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading GitHub activity"
      className="space-y-6 lg:space-y-7"
    >
      {/* Profile Stats Skeleton */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
        {[0, 1, 2, 3].map((item) => (
          <div
            key={item}
            className="rounded-xl border border-border bg-bg p-4 sm:p-5"
          >
            <div className="h-3 w-24 animate-pulse rounded bg-surface-elevated motion-reduce:animate-none" />
            <div className="mt-3 h-7 w-14 animate-pulse rounded bg-surface-elevated motion-reduce:animate-none" />
          </div>
        ))}
      </div>

      {/* Contribution Graph Skeleton */}
      <div className="rounded-2xl border border-border bg-bg p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div className="h-4 w-36 animate-pulse rounded bg-surface-elevated motion-reduce:animate-none" />
          <div className="h-4 w-28 animate-pulse rounded bg-surface-elevated motion-reduce:animate-none" />
        </div>
        <div className="h-28 w-full animate-pulse rounded-xl bg-surface/80 motion-reduce:animate-none" />
      </div>

      {/* Repositories & Commits Skeleton Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-7">
        <div className="space-y-4 lg:col-span-7">
          <div className="h-4 w-44 animate-pulse rounded bg-surface-elevated motion-reduce:animate-none" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[0, 1, 2, 3].map((repo) => (
              <div
                key={repo}
                className="h-36 rounded-xl border border-border bg-bg p-4 sm:p-5"
              >
                <div className="h-4 w-32 animate-pulse rounded bg-surface-elevated motion-reduce:animate-none" />
                <div className="mt-3 h-3 w-full animate-pulse rounded bg-surface motion-reduce:animate-none" />
                <div className="mt-2 h-3 w-2/3 animate-pulse rounded bg-surface motion-reduce:animate-none" />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4 lg:col-span-5">
          <div className="h-4 w-32 animate-pulse rounded bg-surface-elevated motion-reduce:animate-none" />
          <div className="space-y-3 rounded-2xl border border-border bg-bg p-4 sm:p-5">
            {[0, 1, 2, 3].map((commit) => (
              <div key={commit} className="space-y-2 border-b border-border/60 pb-3 last:border-b-0 last:pb-0">
                <div className="h-3.5 w-5/6 animate-pulse rounded bg-surface-elevated motion-reduce:animate-none" />
                <div className="h-3 w-1/2 animate-pulse rounded bg-surface motion-reduce:animate-none" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
