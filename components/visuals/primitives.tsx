import { cn } from "@/lib/utils";

/** Wrapper for a product visual. Decorative: the section text describes it. */
export function Visual({
  label,
  fade = true,
  className,
  children,
}: {
  label: string;
  fade?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div role="img" aria-label={label} className={cn(fade && "visual-fade", className)}>
      <div aria-hidden="true" className="h-full select-none">
        {children}
      </div>
    </div>
  );
}

export function Window({
  title,
  className,
  bodyClassName,
  children,
}: {
  title: React.ReactNode;
  className?: string;
  bodyClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-white/10 bg-background shadow-2xl shadow-black/60",
        className,
      )}
    >
      <div className="relative flex h-9 items-center border-b border-border bg-surface px-3.5">
        <div className="flex gap-2">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
        </div>
        <p className="absolute inset-x-0 text-center text-xs font-medium text-mute">{title}</p>
      </div>
      <div className={cn("font-mono text-xs leading-6 sm:text-[13px]", bodyClassName)}>
        {children}
      </div>
    </div>
  );
}

export function Prompt({
  children,
  className,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <p className={cn("flex gap-[1ch] font-bold text-foreground", className)} style={style}>
      <span className="text-mint">❯</span>
      <span>{children}</span>
    </p>
  );
}

/** One tool call. The dot is mint when done and dim mint while still running, as in the CLI. */
export function ToolLine({
  name,
  arg,
  className,
  style,
  dotClassName,
}: {
  name: string;
  arg: string;
  className?: string;
  style?: React.CSSProperties;
  dotClassName?: string;
}) {
  return (
    <p className={cn("flex items-center gap-[1ch]", className)} style={style}>
      <span
        style={style}
        className={cn("size-1.5 shrink-0 rounded-full bg-mint", dotClassName)}
      />
      <span className="shrink-0 font-bold text-strong">{name}</span>
      <span className="truncate text-mute">{arg}</span>
    </p>
  );
}

/** A key in the approval prompt: y is mint, n and a are grey. */
export function Key({ children, primary }: { children: string; primary?: boolean }) {
  return (
    <span
      className={cn(
        "px-[1ch] font-bold",
        primary ? "bg-mint text-background" : "bg-key text-foreground",
      )}
    >
      {children}
    </span>
  );
}
