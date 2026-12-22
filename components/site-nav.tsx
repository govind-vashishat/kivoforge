import { Container } from "@/components/layout";
import { Logo } from "@/components/logo";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const links = [
  { label: "Features", href: "#features" },
  { label: "Models", href: "#models" },
  { label: "Evals", href: "#evals" },
  { label: "GitHub", href: site.repo },
];

export function SiteNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5" aria-label="Kivo, home">
          <Logo size={24} />
          <span className="text-[17px] font-medium tracking-[-0.01em] text-foreground">Kivo</span>
        </a>
        <nav aria-label="Primary" className="flex items-center gap-2">
          <ul className="hidden items-center sm:flex">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="px-3.5 py-2 text-sm text-mute transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#install"
            className={cn(buttonVariants(), "ml-2 h-9 rounded-full px-4 text-sm")}
          >
            Install
          </a>
        </nav>
      </Container>
    </header>
  );
}
