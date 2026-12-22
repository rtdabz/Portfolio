import { CodeXml, Network, PenTool, Sparkles } from "lucide-react";
export const interests = [
  {
    icon: CodeXml,
    title: "Software development",
    detail: "Web and desktop applications",
  },
  {
    icon: PenTool,
    title: "UI/UX design",
    detail: "Interface layouts and user flows",
  },
  {
    icon: Network,
    title: "Networking and systems",
    detail: "Network setup and system administration",
  },
  {
    icon: Sparkles,
    title: "AI-assisted development",
    detail: "Exploring ideas and debugging code",
  },
];

export const panel =
  "flex flex-col rounded-2xl border border-border bg-bg-secondary p-5 sm:p-8";
export const storyHeader =
  "grid items-center gap-5 text-balance @md:grid-cols-[1fr_clamp(9rem,27%,11.5rem)] @md:gap-7";
export const portrait =
  "aspect-3/2 w-full rounded-xl @md:order-last @md:aspect-9/10";
export const action =
  "focus-ring inline-flex min-h-10 items-center gap-2 self-start rounded-md text-sm font-semibold text-accent-secondary hover:underline underline-offset-4";
export const footer = "mt-auto flex border-t border-border pt-4";
