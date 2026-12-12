export function GitHubSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading GitHub activity"
      className="space-y-6 lg:space-y-7"
    >
      {/* Profile Stats Skeleton */}
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4">
        {[0, 1, 2, 3].map((item) => (
          <div
            key={item}
            className="flex flex-col-reverse gap-2 bg-bg p-4 sm:px-6"
          >
            <div className="h-3 w-24 animate-pulse rounded bg-surface-elevated motion-reduce:animate-none" />
            <div className="h-7 w-14 animate-pulse rounded bg-surface-elevated motion-reduce:animate-none" />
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

      <div className="h-16 border-t border-border py-5">
        <div className="h-5 w-56 animate-pulse rounded bg-surface-elevated motion-reduce:animate-none" />
      </div>
    </div>
  );
}
