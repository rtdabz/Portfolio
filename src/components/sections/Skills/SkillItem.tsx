import Image from "next/image";
import { TechnologyLogo } from "@/components/icons/TechnologyLogo";
import { toolMarks } from "./toolMarks";

const colors: Record<keyof typeof toolMarks, string> = {
  "Node.js": "#5fa04e",
  Git: "#f05033",
  Postman: "#ff6c37",
  GitHub: "currentColor",
  Figma: "#a378ff",
  SketchUp: "#2589eb",
  AutoCAD: "#ef405e",
  Claude: "#db7756",
  Codex: "currentColor",
};

export function ToolLogo({ name }: { name: string }) {
  if (name === "VS Code" || name === "Antigravity") {
    return (
      <Image
        src={name === "VS Code" ? "/images/vscode.svg" : "/images/antigravity.svg"}
        alt=""
        width={28}
        height={28}
        className="size-6 sm:size-7"
      />
    );
  }

  if (!Object.hasOwn(toolMarks, name)) {
    return <TechnologyLogo name={name} />;
  }

  const key = name as keyof typeof toolMarks;
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill={colors[key]}>
      <path d={toolMarks[key]} />
    </svg>
  );
}

export function SkillItem({ name }: { name: string }) {
  return (
    <li className="group/tool flex min-w-0 flex-col items-center gap-2.5 text-center text-xs font-medium text-text-secondary lg:text-sm">
      <span className="grid size-12 place-items-center rounded-2xl border border-border bg-bg text-text-primary shadow-sm transition-colors group-hover/tool:border-border-accent sm:size-14 [&>svg]:size-6! sm:[&>svg]:size-7!">
        <ToolLogo name={name} />
      </span>
      {name}
    </li>
  );
}
