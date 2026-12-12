import {
  PageSkeleton,
  Skeleton,
  SkeletonLine as Line,
} from "@/components/ui/Skeleton";
import { JOURNEY_MILESTONES as milestones } from "@/data/experience";
import { LEARNING_JOURNEY as learning } from "@/data/learning-journey";

function PerspectiveSkeleton() {
  return (
    <>
      <div className="relative flex items-center justify-center overflow-x-clip py-5 sm:py-8">
        <div className="relative aspect-video w-[76%] sm:w-[62%] lg:w-[54%]">
          {milestones.length > 1 &&
            [-1, 1].map((side) => (
              <div
                key={side}
                className="skeleton absolute inset-0 rounded-xl opacity-60 [--journey-depth:1700px] lg:[--journey-depth:1250px]"
                style={{
                  transform: `perspective(var(--journey-depth)) translate(${side * 76}%,3%) scale(0.76) rotateY(${side * 26}deg)`,
                }}
              />
            ))}
          <Skeleton className="absolute inset-0 rounded-xl border border-border" />
        </div>
      </div>
      {milestones.length > 1 && (
        <div className="flex items-center justify-center gap-2 sm:gap-4">
          <Skeleton className="size-10 shrink-0 rounded-full" />
          <div className="flex">
            {milestones.map(({ id }, i) => (
              <div key={id} className="flex w-7 justify-center">
                <Skeleton
                  className={
                    i ? "size-1.5 rounded-full" : "h-1.5 w-6 rounded-full"
                  }
                />
              </div>
            ))}
          </div>
          <Skeleton className="size-10 shrink-0 rounded-full" />
        </div>
      )}
      <div className="mx-auto mt-6 grid max-w-4xl sm:mt-8">
        {milestones.map((item, i) => (
          <article
            key={item.id}
            className="col-start-1 row-start-1 min-w-0 space-y-3 not-first:invisible"
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium">
              <span className="font-semibold uppercase tracking-[0.08em]">
                <Line>{item.category}</Line>
              </span>
              <Line>{item.date}</Line>
              <span className="ml-auto hidden font-mono sm:inline">
                <Line>
                  0{i + 1} / 0{milestones.length}
                </Line>
              </span>
            </div>
            <h3 className="text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
              <Line>{item.title}</Line>
            </h3>
            <p className="leading-relaxed">
              <Line>{item.description}</Line>
            </p>
          </article>
        ))}
      </div>
      <div className="mx-auto mt-4 flex max-w-4xl items-center justify-between gap-4 border-t border-border py-4 text-sm font-medium">
        <div className="grid">
          {milestones.map((item) => (
            <span
              key={item.id}
              className="col-start-1 row-start-1 self-center not-first:invisible"
            >
              <Line>{item.role}</Line>
            </span>
          ))}
        </div>
        <Skeleton className="size-4 shrink-0" />
      </div>
    </>
  );
}

export default function JourneySkeleton() {
  return (
    <PageSkeleton label="journey">
      <PerspectiveSkeleton />
      <div className="mt-6 border-t border-border pt-10 sm:pt-12">
        <div className="mb-7 max-w-2xl space-y-2 sm:mb-8">
          <h3 className="text-lg font-semibold tracking-[-0.015em] sm:text-xl">
            <Line>{learning.heading}</Line>
          </h3>
          <p className="text-sm leading-[1.68] sm:text-[0.9375rem]">
            <Line>{learning.description}</Line>
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {learning.themes.map((theme) => (
            <div
              key={theme.id}
              className="flex items-start gap-3.5 rounded-xl border border-border bg-bg-secondary p-5 md:last:odd:col-span-2 lg:last:odd:col-span-1"
            >
              <Skeleton className="mt-0.5 size-9 shrink-0 rounded-lg" />
              <div className="space-y-1.5">
                <h4 className="text-[0.9375rem] font-semibold tracking-[-0.01em] sm:text-base">
                  <Line>{theme.title}</Line>
                </h4>
                <p className="text-sm leading-[1.62]">
                  <Line>{theme.description}</Line>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Skeleton className="mt-6 h-6 w-64" />
    </PageSkeleton>
  );
}
