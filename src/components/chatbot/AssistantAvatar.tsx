"use client";

import Image from "next/image";
import { cn } from "@/lib/cn";
import assistantAvatar from "../../../public/images/richie-assistant-avatar.png";

export type AssistantAvatarSize = "header" | "launcher";

interface AssistantAvatarProps {
  size?: AssistantAvatarSize;
  alt?: string;
  decorative?: boolean;
  className?: string;
}

const AVATAR_SIZE_CLASSES: Record<AssistantAvatarSize, string> = {
  header: "h-10 w-10",
  launcher: "h-full w-full",
};

const AVATAR_IMAGE_SIZES: Record<AssistantAvatarSize, string> = {
  header: "40px",
  launcher: "(min-width: 640px) 60px, 56px",
};

/**
 * Circular mascot avatar shared between the floating launcher and chat header
 * so sizing, cropping, and surface contrast stay consistent across Light and Dark themes.
 */
export function AssistantAvatar({
  size = "header",
  alt = "Richie's Assistant",
  decorative = false,
  className,
}: AssistantAvatarProps) {
  return (
    <span
      aria-hidden={decorative ? true : undefined}
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#f6f3ff] ring-1 ring-inset ring-accent/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]",
        AVATAR_SIZE_CLASSES[size],
        className,
      )}
    >
      <Image
        src={assistantAvatar}
        alt={decorative ? "" : alt}
        fill
        sizes={AVATAR_IMAGE_SIZES[size]}
        className="object-contain object-center p-0.5 select-none"
      />
    </span>
  );
}
