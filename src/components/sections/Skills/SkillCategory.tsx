import { MotionReveal } from "@/components/ui/motion";
import { SkillItem } from "./SkillItem";

interface SkillCategoryProps {
  title: string;
  tools: readonly string[];
}

export function SkillCategory({ title, tools }: SkillCategoryProps) {
  const [span, columns] = tools.length > 6
    ? [
        "md:col-span-full",
        "flex flex-wrap justify-center max-sm:[&>li]:basis-1/3 max-sm:[&>li:is(:nth-child(-n+4),:nth-last-child(-n+4))]:basis-1/4 sm:[&>li]:basis-1/7 xl:[&>li]:flex-1 xl:max-2xl:[&>li]:text-xs",
      ]
    : tools.length > 3
      ? ["md:col-span-2 xl:col-start-2 xl:row-start-2", "grid grid-cols-3 md:grid-cols-6"]
      : ["", "grid grid-cols-3"];

  return (
    <MotionReveal className={span}>
      <article className="h-full rounded-2xl border border-border bg-bg-secondary px-3 py-5 lg:p-6 xl:px-3 2xl:px-6">
        <h3 className="mb-5 px-1 text-base font-semibold tracking-tight text-text-primary lg:text-lg">
          {title}
        </h3>
        <ul
          aria-label={title}
          className={`gap-y-5 ${columns}`}
        >
          {tools.map((tool) => <SkillItem key={tool} name={tool} />)}
        </ul>
      </article>
    </MotionReveal>
  );
}
