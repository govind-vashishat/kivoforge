import type { LucideIcon } from "lucide-react";
import { CopyInstall } from "@/components/copy-install";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Container({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-[1200px] px-5 sm:px-8", className)}
      {...props}
    />
  );
}

const actionClass = "h-12 rounded-xl px-6 text-[15px]";

export function PrimaryActions({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-wrap justify-center gap-3", className)}>
      <a href={site.repo} className={cn(buttonVariants(), actionClass)}>
        View on GitHub
      </a>
      <a href={site.readme} className={cn(buttonVariants({ variant: "outline" }), actionClass)}>
        Read the README
      </a>
    </div>
  );
}

export function InstallActions({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className={className} style={style}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center">
        <CopyInstall />
        <a href={site.repo} className={buttonVariants({ size: "lg" })}>
          View on GitHub
        </a>
      </div>
      <p className="mt-4 text-center text-sm text-mute">Needs an API key for OpenAI, Anthropic or DeepSeek.</p>
    </div>
  );
}

export type Feature = { title: string; text: string; icon: LucideIcon };

export function FeatureGrid({ items }: { items: Feature[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(({ title, text, icon: Icon }) => (
        <li key={title} className="rounded-2xl border border-border bg-surface p-6">
          <Icon className="size-5 text-strong" aria-hidden="true" />
          <h3 className="mt-6 text-[17px] font-medium text-foreground">{title}</h3>
          <p className="mt-2 text-[15px] leading-relaxed">{text}</p>
        </li>
      ))}
    </ul>
  );
}

function SectionLabel({ number, label }: { number: string; label: string }) {
  return (
    <p className="flex items-center gap-3 text-sm text-foreground">
      <span className="grid grid-cols-2 gap-0.5" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="size-1.5 rounded-full bg-blue" />
        ))}
      </span>
      <span className="font-mono">{number}</span>
      <span className="h-px w-8 bg-border" aria-hidden="true" />
      {label}
    </p>
  );
}

export function FeatureSection({
  id,
  number,
  label,
  title,
  description,
  href = site.readme,
  children,
}: {
  id: string;
  number: string;
  label: string;
  title: string;
  description: string;
  href?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-20 sm:py-28">
      <Container>
        <div data-reveal>
          <SectionLabel number={number} label={label} />
          <h2
            id={`${id}-title`}
            className="mt-6 max-w-[20ch] text-4xl leading-[1.05] font-semibold tracking-[-0.04em] text-balance text-foreground sm:text-5xl lg:text-[3.5rem]"
          >
            {title}
          </h2>
          <p className="mt-6 max-w-[58ch] text-lg leading-relaxed">{description}</p>
          <a
            href={href}
            className="mt-5 inline-block text-[15px] text-foreground transition-colors hover:text-strong"
          >
            Learn more <span aria-hidden="true">→</span>
          </a>
        </div>
        <div
          data-reveal
          style={{ "--d": "0.12s" } as React.CSSProperties}
          className="mt-12 sm:mt-14"
        >
          {children}
        </div>
      </Container>
    </section>
  );
}
