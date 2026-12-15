import { cn } from "@/lib/utils";

/** Wrapper for a product visual. Decorative: the section text describes it. */
export function Visual({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div role="img" aria-label={label} className={cn("visual-fade", className)}>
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
        "overflow-hidden rounded-[14px] border border-border bg-surface",
        className,
      )}
    >
      <div className="relative flex h-10 items-center border-b border-border px-4">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
        </div>
        <p className="absolute inset-x-0 text-center font-mono text-xs text-mute">
          {title}
        </p>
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
    <p className={cn("flex gap-[1ch] text-foreground", className)} style={style}>
      <span className="text-blue">❯</span>
      <span>{children}</span>
    </p>
  );
}

/** One tool call. The dot is blue when done and dim blue while still running, as in the CLI. */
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
        className={cn("size-1.5 shrink-0 rounded-full bg-blue", dotClassName)}
      />
      <span className="w-[10ch] shrink-0 text-mute">{name}</span>
      <span className="whitespace-nowrap text-strong">{arg}</span>
    </p>
  );
}
