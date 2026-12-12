import type { ReactNode } from "react";

export function Skeleton({ className }: { className: string }) {
  return <div aria-hidden="true" className={`skeleton ${className}`} />;
}

// Preserve the final line wrapping without exposing placeholder text to readers.
export function SkeletonLine({ children }: { children: ReactNode }) {
  return (
    <i aria-hidden="true" className="skeleton skeleton-line">
      {children}
    </i>
  );
}

export function PageSkeleton({
  label,
  children,
  className = "panel-page",
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className={className}
      aria-busy="true"
    >
      <span role="status" className="sr-only">
        Loading {label}
      </span>
      <div className="contents" aria-hidden="true" inert>
        {children}
      </div>
    </main>
  );
}
