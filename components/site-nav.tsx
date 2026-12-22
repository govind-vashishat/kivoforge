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
    <header className="sticky top-3 z-40 px-3 sm:top-4 sm:px-6">
      <div className="mx-auto flex h-14 max-w-[880px] items-center justify-between gap-4 rounded-2xl border border-border bg-surface/90 pr-2 pl-4 backdrop-blur-md">
        <a href="#top" className="flex items-center gap-2.5" aria-label="Kivo, home">
          <Logo size={22} />
          <span className="text-[15px] font-medium text-foreground">Kivo</span>
        </a>
        <nav aria-label="Primary" className="flex items-center gap-1">
          <ul className="hidden items-center sm:flex">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="px-3 py-2 text-sm text-mute transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#install"
            className={cn(buttonVariants({ variant: "default" }), "ml-2 h-10 rounded-xl px-4 text-sm")}
          >
            Install
          </a>
        </nav>
      </div>
    </header>
  );
}
