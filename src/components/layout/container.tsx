import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ContainerSize = "narrow" | "default" | "wide" | "full";

export interface ContainerProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  size?: ContainerSize;
  as?: ElementType;
}

const CONTAINER_WIDTH_CLASSES: Record<ContainerSize, string> = {
  narrow: "max-w-3xl",
  default: "max-w-[88rem] 2xl:max-w-[90rem]",
  wide: "max-w-[90rem]",
  full: "max-w-none",
};

export function Container({
  children,
  size = "default",
  as: Component = "div",
  className,
  ...props
}: ContainerProps) {
  return (
    <Component
      className={cn(
        "mx-auto w-full px-5 sm:px-8 lg:px-10 xl:px-12",
        CONTAINER_WIDTH_CLASSES[size],
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
