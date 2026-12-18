import { cn } from "@/lib/utils";

export function Logo({ size = 24, className }: { size?: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- a small static logo needs no optimisation
    <img
      src="/logo.png"
      alt=""
      width={size}
      height={Math.round((size * 534) / 512)}
      className={cn("shrink-0", className)}
    />
  );
}
