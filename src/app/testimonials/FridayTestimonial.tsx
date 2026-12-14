import { SkeletonLine } from "@/components/ui/Skeleton";

const quote =
  "FRIDAY's voice interaction design is really bright. It can respond quickly through voice commands, and the interactive experience is very smooth for developers.";
const company = "Weifang Leiming Cloud Network Technology Co., Ltd.";

export function FridayTestimonial({ loading = false }: { loading?: boolean }) {
  const line = (text: string) =>
    loading ? <SkeletonLine>{text}</SkeletonLine> : text;

  return (
    <figure className="my-auto">
      <blockquote className="text-sm leading-relaxed text-text-primary">
        {line(`“${quote}”`)}
      </blockquote>
      <figcaption className="mt-4 border-l-2 border-action pl-3">
        <strong className="block text-[13px] leading-snug text-balance">
          {line(company)}
        </strong>
        <time
          dateTime="2026-12-11"
          className="mt-1 block text-xs text-balance text-text-secondary"
        >
          {line("Feedback received December 11, 2026")}
        </time>
      </figcaption>
    </figure>
  );
}
