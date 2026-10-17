import { cn } from "@/lib/utils";

// The Kivo cube, traced from the pixel-art mark in the CLI banner (src/cli/ui/Banner.tsx):
// a mint top face, a left face of three slabs (lighter to darker), and a dark right face
// with a mint ">_" prompt. The grid is 20 x 21, one unit per banner pixel.
export function Logo({
  size = 24,
  className,
  title,
}: {
  /** Width in px; the height follows the 20:21 grid. */
  size?: number;
  className?: string;
  title?: string;
}) {
  return (
    <svg
      width={size}
      height={(size * 21) / 20}
      viewBox="0 0 20 21"
      fill="none"
      className={cn("shrink-0", className)}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <path d="M10 0 20 5 10 10 0 5Z" fill="#4FE3B0" />
      <path d="M0 5 10 10V13L0 8Z" fill="#2FAE8B" />
      <path d="M0 9 10 14V17L0 12Z" fill="#1F7D65" />
      <path d="M0 13 10 18V21L0 16Z" fill="#145443" />
      <path d="M10 10 20 5V16L10 21Z" fill="#13261F" />
      <path
        d="M12.4 10.6 14.4 12.5 12.4 14.4M15.2 14.6 18.6 12.9"
        stroke="#4FE3B0"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
