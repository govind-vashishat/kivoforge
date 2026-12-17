import type { LucideIcon } from "lucide-react";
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

export function GitHubButton({ className }: { className?: string }) {
  return (
    <a
      href={site.repo}
      className={cn(buttonVariants({ variant: "brand" }), "h-12 rounded-xl px-6 text-[15px]", className)}
    >
      View on GitHub
    </a>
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

export function FeatureSection({
  id,
  label,
  title,
  description,
  children,
}: {
  id: string;
  label: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-20 sm:py-28">
      <Container>
        <div data-reveal>
          <p className="font-mono text-sm text-blue">❯ {label}</p>
          <div className="mt-4 grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-16">
            <h2
              id={`${id}-title`}
              className="text-[2rem] leading-[1.1] font-medium tracking-[-0.035em] text-balance text-foreground sm:text-[2.5rem]"
            >
              {title}
            </h2>
            <p className="max-w-[46ch] text-[17px] leading-relaxed lg:justify-self-end">
              {description}
            </p>
          </div>
        </div>
        <div
          data-reveal
          style={{ "--d": "0.12s" } as React.CSSProperties}
          className="mt-10 sm:mt-12"
        >
          {children}
        </div>
      </Container>
    </section>
  );
}
