"use client";

import { useEffect, useState } from "react";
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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-colors duration-300",
        scrolled ? "border-border/60 bg-background/80 backdrop-blur-md" : "border-transparent",
      )}
    >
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
