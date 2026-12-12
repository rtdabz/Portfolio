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
            className="flex flex-col-reverse gap-1 bg-bg p-4 sm:px-6"
          >
            <div className="h-4 w-24 skeleton rounded" />
            <div className="h-8 w-14 skeleton rounded" />
          </div>
        ))}
      </div>

      {/* Contribution Graph Skeleton */}
      <div className="rounded-2xl border border-border bg-bg p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div className="h-4 w-36 skeleton rounded" />
          <div className="h-4 w-28 skeleton rounded" />
        </div>
        <div className="h-24 w-full skeleton rounded-xl sm:h-28" />
        <div className="mt-3 flex justify-between border-t border-border pt-3">
          <div className="skeleton h-4 w-32" />
          <div className="skeleton h-4 w-24" />
        </div>
      </div>

      <div className="h-16 border-t border-border py-5">
        <div className="h-5 w-56 skeleton rounded" />
      </div>
    </div>
  );
}
