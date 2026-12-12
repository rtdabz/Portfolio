"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

// The placeholder sits behind the image, so cached images can paint before hydration.
export function SkeletonImage({
  src,
  alt,
  ...props
}: Omit<ImageProps, "onLoad" | "onError">) {
  const [settled, setSettled] = useState<ImageProps["src"]>();
  const finish = () => setSettled(src);

  return (
    <Image
      {...props}
      src={src}
      alt={alt}
      data-pending-image={settled !== src || undefined}
      onLoad={finish}
      onError={finish}
    />
  );
}
