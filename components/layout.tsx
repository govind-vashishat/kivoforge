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
      className={cn(
        buttonVariants({ variant: "outline", size: "lg" }),
        "h-11 rounded-full px-5 text-[15px]",
        className,
      )}
    >
      View on GitHub
    </a>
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
          <p className="font-mono text-sm text-mute">❯ {label}</p>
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
