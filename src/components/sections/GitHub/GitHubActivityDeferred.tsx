"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { useInView } from "motion/react";
import { GitHubSkeleton } from "@/components/sections/GitHub/GitHubSkeleton";

const GitHubActivityClient = dynamic(
  () => import("./GitHubActivityClient").then((module) => module.GitHubActivityClient),
  { loading: GitHubSkeleton },
);

export function GitHubActivityDeferred(props: { profileUrl: string; username: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldLoad = useInView(containerRef, { once: true, margin: "400px" });

  return (
    <div ref={containerRef} className={shouldLoad ? undefined : "[&_.animate-pulse]:animate-none"}>
      {shouldLoad ? <GitHubActivityClient {...props} /> : <GitHubSkeleton />}
    </div>
  );
}
