"use client";

import { lazy, Suspense, useEffect, useRef, type ComponentProps } from "react";
import { X } from "lucide-react";
import { Skeleton } from "@/components/ui/Skeleton";

const Gallery = lazy(async () => ({
  default: (await import("./ProjectImageGallery")).ProjectImageGallery,
}));

function GallerySkeleton({
  onClose,
  count,
  caption,
}: {
  onClose: () => void;
  count: number;
  caption?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);
  return (
    <dialog
      ref={dialog}
      onCancel={onClose}
      aria-label="Loading image gallery"
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-bg text-text-primary open:flex open:flex-col backdrop:bg-black/90"
    >
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-6">
        <Skeleton className="h-5 w-1/3" />
        <Skeleton className="ml-auto h-7 w-16 rounded-full" />
        <button
          type="button"
          className="focus-ring cursor-pointer p-2"
          aria-label="Close image gallery"
          onClick={onClose}
        >
          <X size={20} />
        </button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 py-4 sm:px-16 sm:py-6">
        <Skeleton className="aspect-video max-h-full w-full max-w-5xl rounded-xl" />
        {count > 1 && (
          <>
            <Skeleton className="absolute left-3 size-10 rounded-full border border-border" />
            <Skeleton className="absolute right-3 size-10 rounded-full border border-border" />
          </>
        )}
      </div>
      {caption && <div className="mx-auto mt-3 h-5 w-2/3 max-w-2xl skeleton" />}
      {count > 1 && (
        <div className="flex shrink-0 justify-center gap-2 overflow-hidden border-t border-border px-4 py-3">
          {Array.from({ length: count }, (_, index) => (
            <Skeleton
              key={index}
              className="h-11 w-16 shrink-0 rounded-lg sm:h-12 sm:w-20"
            />
          ))}
        </div>
      )}
    </dialog>
  );
}

export function LazyProjectGallery(props: ComponentProps<typeof Gallery>) {
  return (
    <Suspense
      fallback={
        props.isOpen ? (
          <GallerySkeleton
            count={props.images.length}
            caption={props.images[props.activeIndex]?.caption}
            onClose={props.onClose}
          />
        ) : null
      }
    >
      <Gallery {...props} />
    </Suspense>
  );
}
