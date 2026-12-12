"use client";

import { useRef, type PointerEvent } from "react";
import { motion, type HTMLMotionProps } from "motion/react";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { cn } from "@/lib/cn";

export function useMagneticPointer() {
  const reduced = useReducedMotionPreference();
  const frame = useRef<number | null>(null);

  function reset(event: PointerEvent<HTMLElement>) {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
    event.currentTarget.style.removeProperty("--pointer-x");
    event.currentTarget.style.removeProperty("--pointer-y");
  }

  function move(event: PointerEvent<HTMLElement>) {
    if (reduced || event.pointerType !== "mouse") return;
    const { currentTarget: element, clientX, clientY } = event;
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      frame.current = null;
      const rect = element.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      element.style.setProperty("--pointer-x", `${(x / rect.width - 0.5) * 6}px`);
      element.style.setProperty("--pointer-y", `${(y / rect.height - 0.5) * 4}px`);
    });
  }

  return { onPointerMove: move, onPointerLeave: reset, onPointerCancel: reset };
}

export function InteractiveCard({ className, ...props }: HTMLMotionProps<"article">) {
  return (
    <motion.article
      {...props}
      className={cn("interactive-card", className)}
    />
  );
}
