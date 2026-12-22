import { cn } from "@/lib/utils";

export function Logo({ size = 24, className }: { size?: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- a small static logo needs no optimisation
    <img src="/mark.svg" alt="" width={size} height={size} className={cn("shrink-0", className)} />
  );
}
