import { Logo } from "@/components/logo";
import { site } from "@/lib/site";

export function KivoBanner({ cwd, className, style }: {
  cwd: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className={className} style={style}>
      <div className="flex items-center gap-4 sm:gap-6">
        <Logo size={64} className="size-14 sm:size-16" />
        <div className="min-w-0">
          <p>
            <span className="font-bold text-foreground">kivo</span>
            <span className="text-faint"> v{site.version}</span>
          </p>
          <p className="text-mute">a terminal coding agent</p>
          <p className="truncate text-faint">{cwd}</p>
          <p className="hidden text-faint sm:block">
            <span className="text-foreground">/help</span> for commands ·{" "}
            <span className="text-foreground">ctrl-c</span> to quit
          </p>
        </div>
      </div>
    </div>
  );
}
