import { cn } from "@/lib/utils";

export function Logo({ size = 24, className }: { size?: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- a small static SVG needs no optimisation
    <img
      src="/logo.svg"
      alt=""
      width={size}
      height={Math.round((size * 657) / 631)}
      className={cn("shrink-0", className)}
    />
  );
}
