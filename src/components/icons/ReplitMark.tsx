import type { SVGProps } from "react";

/**
 * Monochrome Replit geometric mark rendered in currentColor for Light and Dark themes.
 */
export function ReplitMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className="h-4 w-4 shrink-0"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M4 4.5A1.5 1.5 0 0 1 5.5 3h5A1.5 1.5 0 0 1 12 4.5V9H5.5A1.5 1.5 0 0 1 4 7.5v-3ZM12 9h6.5A1.5 1.5 0 0 1 20 10.5v3a1.5 1.5 0 0 1-1.5 1.5H12V9ZM5.5 15H12v4.5a1.5 1.5 0 0 1-1.5 1.5h-5A1.5 1.5 0 0 1 4 19.5v-3A1.5 1.5 0 0 1 5.5 15Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}
