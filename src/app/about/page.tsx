import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Layers, Route } from "lucide-react";
import { SkeletonImage } from "@/components/ui/SkeletonImage";
import { ABOUT_CONTENT } from "@/data/about";
import { interests, panel, storyHeader, portrait, footer, action } from "./story";

export const metadata = {
  title: "About me",
  description: ABOUT_CONTENT.paragraphs[0],
};

export default function AboutPage() {
  const [intro, ...story] = ABOUT_CONTENT.paragraphs;
  return (
    <main className="panel-page @container" id="main-content" tabIndex={-1}>
      <Link href="/" className={`${action} mb-3`}>
        <ArrowLeft size={16} /> Back to overview
      </Link>
      <div className="grid gap-5 @min-[54rem]:grid-cols-[1.75fr_1fr]">
        <article className={`${panel} @container sm:px-10 sm:pt-10`}>
          <header className={storyHeader}>
            <SkeletonImage
              src="/images/richie-about.webp"
              alt="Richie Dadubo smiling in a white shirt"
              width={1024}
              height={1536}
              sizes="(max-width: 519px) calc(100vw - 72px), 184px"
              loading="eager"
              className={`${portrait} object-cover object-[50%_17%] outline outline-offset-4 outline-accent/45 @md:object-[50%_30%]`}
            />
            <div>
              <h1 className="flex items-center gap-3 text-3xl font-bold tracking-tight sm:text-4xl">
                <BookOpen className="text-accent-secondary" size={28} /> My story
              </h1>
              <p className="mt-4 text-lg font-medium leading-relaxed @lg:text-xl">
                {intro}
              </p>
            </div>
          </header>
          <div className="max-w-[66ch] space-y-5 py-6 text-[0.9375rem] leading-7 text-text-secondary sm:text-base sm:leading-7">
            {story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <footer className={footer}>
            <Link href="/journey" className={action}>
              <Route size={17} /> Explore my journey <ArrowRight size={15} />
            </Link>
          </footer>
        </article>
        <section aria-labelledby="interests" className={panel}>
          <h2 id="interests" className="text-xl font-bold tracking-tight">
            What I explore
          </h2>
          <ul className="my-2 grid grow divide-y divide-border">
            {interests.map(({ icon: Icon, title, detail }) => (
              <li key={title} className="flex items-center gap-3.5 py-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent-secondary/10 text-accent-secondary">
                  <Icon size={20} />
                </span>
                <div>
                  <h3 className="font-semibold tracking-tight">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                    {detail}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <footer className={footer}>
            <Link href="/expertise" className={action}>
              <Layers size={17} /> My skills and tools <ArrowRight size={15} />
            </Link>
          </footer>
        </section>
      </div>
    </main>
  );
}
