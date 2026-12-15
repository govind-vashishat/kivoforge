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

export type Feature = { title: string; text: string };

export function FeatureGrid({ items }: { items: Feature[] }) {
  return (
    <ul className="grid gap-x-10 gap-y-8 border-t border-border pt-10 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <li key={item.title}>
          <h3 className="text-[17px] font-medium text-foreground">{item.title}</h3>
          <p className="mt-2 leading-relaxed">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}

/** Linear-style section: title left, description right, product visual below. */
export function FeatureSection({
  id,
  title,
  description,
  href = site.readme,
  children,
}: {
  id: string;
  title: string;
  description: string;
  href?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-14 sm:py-20">
      <Container>
        <div data-reveal className="grid gap-5 lg:grid-cols-2 lg:gap-16">
          <h2
            id={`${id}-title`}
            className="text-[1.75rem] leading-[1.1] font-medium tracking-[-0.025em] text-balance text-foreground sm:text-4xl lg:text-[2.75rem]"
          >
            {title}
          </h2>
          <div className="lg:pt-2">
            <p className="max-w-[48ch] text-[17px] leading-relaxed">{description}</p>
            <a
              href={href}
              className="mt-5 inline-block text-[15px] text-blue transition-colors hover:text-blue-dim"
            >
              Learn more <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
        <div
          data-reveal
          style={{ "--d": "0.12s" } as React.CSSProperties}
          className="mt-10 sm:mt-14"
        >
          {children}
        </div>
      </Container>
    </section>
  );
}
