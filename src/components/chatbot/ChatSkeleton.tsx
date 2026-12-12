import { Skeleton } from "@/components/ui/Skeleton";

export function ChatIdentitySkeleton() {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <Skeleton className="size-10 shrink-0 rounded-full" />
      <div className="min-w-0 space-y-2">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-3 w-40" />
      </div>
    </div>
  );
}

export function ComposerSkeleton({ embedded = false }: { embedded?: boolean }) {
  return (
    <div
      className={`shrink-0 px-4 pt-2 sm:px-5 ${embedded ? "pb-1" : "pb-[max(1rem,env(safe-area-inset-bottom))] sm:pb-5"}`}
    >
      <div className="flex items-center justify-between gap-2 rounded-2xl border border-border-control bg-surface p-2 pl-4">
        <Skeleton className="h-4 w-2/5" />
        <Skeleton className="size-9 rounded-xl" />
      </div>
    </div>
  );
}
