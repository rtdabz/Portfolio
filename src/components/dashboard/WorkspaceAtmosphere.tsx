"use client";

import { useRef } from "react";
import { useInView } from "motion/react";
import { usePageVisible } from "@/hooks/use-page-visible";

function DriftingAtmosphere({ section }: { section: "overview" | "journey" | "about" }) {
  const field = useRef<HTMLDivElement>(null);
  const inView = useInView(field);
  const pageVisible = usePageVisible();

  return (
    <div
      ref={field}
      className="workspace-atmosphere"
      data-atmosphere={section}
      data-drifting={inView && pageVisible}
      aria-hidden="true"
    />
  );
}

export function WorkspaceAtmosphere({ pathname }: { pathname: string }) {
  const section = pathname.split("/")[1];

  switch (section) {
    case "":
      return <DriftingAtmosphere key="overview" section="overview" />;
    case "journey":
    case "about":
      return <DriftingAtmosphere key={section} section={section} />;
    case "projects":
    case "services":
    case "credentials":
    case "expertise":
    case "testimonials":
      return <div className="workspace-atmosphere" data-atmosphere={section} aria-hidden="true" />;
    default:
      return null;
  }
}
