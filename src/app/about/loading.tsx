import {
  PageSkeleton,
  Skeleton,
  SkeletonLine as Line,
} from "@/components/ui/Skeleton";
import { ABOUT_CONTENT } from "@/data/about";
import { interests, panel, storyHeader, portrait, footer } from "./story";
function FooterSkeleton() {
  return (
    <footer className={footer}>
      <div className="flex h-10 items-center gap-2">
        <Skeleton className="size-4" />
        <Skeleton className="h-4 w-36" />
        <Skeleton className="size-4" />
      </div>
    </footer>
  );
}
export default function AboutSkeleton() {
  const [intro, ...story] = ABOUT_CONTENT.paragraphs;
  return (
    <PageSkeleton label="about me" className="panel-page @container">
      <div className="mb-3 flex h-10 items-center gap-2">
        <Skeleton className="size-4" />
        <Skeleton className="h-4 w-28" />
      </div>
      <div className="grid gap-5 @min-[54rem]:grid-cols-[1.75fr_1fr]">
        <article className={`${panel} @container sm:px-10 sm:pt-10`}>
          <header className={storyHeader}>
            <Skeleton className={portrait} />
            <div>
              <h1 className="flex items-center gap-3 text-3xl font-bold tracking-tight sm:text-4xl">
                <i className="skeleton size-7" />
                <Line>My story</Line>
              </h1>
              <p className="mt-4 text-lg font-medium leading-relaxed @lg:text-xl">
                <Line>{intro}</Line>
              </p>
            </div>
          </header>
          <div className="max-w-[66ch] space-y-5 py-6 text-[0.9375rem] leading-7 sm:text-base sm:leading-7">
            {story.map((text) => (
              <p key={text}>
                <Line>{text}</Line>
              </p>
            ))}
          </div>
          <FooterSkeleton />
        </article>
        <section className={panel}>
          <h2 className="text-xl font-bold tracking-tight">
            <Line>What I explore</Line>
          </h2>
          <ul className="my-2 grid grow divide-y divide-border">
            {interests.map(({ title, detail }) => (
              <li key={title} className="flex items-center gap-3.5 py-4">
                <Skeleton className="size-10 shrink-0 rounded-xl" />
                <div>
                  <h3 className="font-semibold tracking-tight">
                    <Line>{title}</Line>
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed">
                    <Line>{detail}</Line>
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <FooterSkeleton />
        </section>
      </div>
    </PageSkeleton>
  );
}
