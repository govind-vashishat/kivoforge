import { Container, FeatureSection, InstallActions } from "@/components/layout";
import { Logo } from "@/components/logo";
import { SiteNav } from "@/components/site-nav";
import { DiffVisual } from "@/components/visuals/diff-visual";
import { EditorVisual } from "@/components/visuals/editor-visual";
import { EvalsVisual } from "@/components/visuals/evals-visual";
import { HeroSession } from "@/components/visuals/hero-session";
import { ProjectVisual } from "@/components/visuals/project-visual";
import { TestsVisual } from "@/components/visuals/tests-visual";
import { site } from "@/lib/site";

const footerLink = "text-mute transition-colors hover:text-foreground";

const footerLinks = [
  { label: "GitHub", href: site.repo },
  { label: "npm", href: site.npm },
  { label: "README", href: site.readme },
  { label: "MIT license", href: site.license },
];

export default function Home() {
  return (
    <div className="relative isolate flex min-h-full flex-col">
      <div
        className="page-wash pointer-events-none absolute inset-x-0 top-0 -z-10 h-[720px]"
        aria-hidden="true"
      />
      <SiteNav />

      <main id="top">
        <section aria-labelledby="hero-title" className="pt-14 pb-14 sm:pt-24 sm:pb-20">
          <Container>
            <p className="fade-in text-center">
              <a
                href={site.releases}
                className="group text-[15px] text-mute transition-colors hover:text-foreground"
              >
                <span className="text-mint">{site.version}</span> · Use any model{" "}
                <span aria-hidden="true">→</span>
              </a>
            </p>
            <h1
              id="hero-title"
              style={{ "--d": "0.08s" } as React.CSSProperties}
              className="fade-in mt-6 text-center text-[2.375rem] leading-[1.06] font-medium tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[3.5rem] xl:text-[4rem]"
            >
              The open-source coding agent{" "}
              <br className="hidden lg:block" />
              for your terminal
            </h1>
            <p
              style={{ "--d": "0.16s" } as React.CSSProperties}
              className="fade-in mx-auto mt-6 max-w-[40ch] text-center text-[17px] leading-relaxed text-balance lg:max-w-none">
              Describe a task, and Kivo reads your code, edits files, and runs
              your tests until it&apos;s done.
            </p>
            <InstallActions
              className="fade-in mt-9"
              style={{ "--d": "0.24s" } as React.CSSProperties}
            />
            <div
              className="fade-in mt-14 sm:mt-16"
              style={{ "--d": "0.36s" } as React.CSSProperties}
            >
              <HeroSession />
            </div>
          </Container>
        </section>

        <FeatureSection
          id="features"
          title="Works in your project"
          description="Run Kivo from any project folder. It reads and searches your files to understand the code before it changes anything."
        >
          <ProjectVisual />
        </FeatureSection>

        <FeatureSection
          id="edits"
          title="Edits you can review"
          description="Changes are made as exact text replacements, so every edit is small and easy to check. If an edit doesn't match the file, Kivo sees the error and tries again."
        >
          <DiffVisual />
        </FeatureSection>

        <FeatureSection
          id="checks"
          title="Checks its own work"
          description="Kivo runs your tests and other commands, reads the output, and keeps going until the task is done or it needs your input."
        >
          <TestsVisual />
        </FeatureSection>

        <FeatureSection
          id="evals"
          title="Measured with evals"
          description="Kivo is tested against small projects that each contain a real bug and a test that checks the fix. Every change is measured: pass rate, steps taken, and tokens used."
        >
          <EvalsVisual />
        </FeatureSection>

        <FeatureSection
          id="code"
          title="Small enough to read"
          description="Kivo is a few TypeScript files with no agent framework. The agent core reports everything it does as events, so the terminal interface, the eval runner, and the upcoming web interface all use the same agent."
        >
          <EditorVisual />
        </FeatureSection>

        <section id="install" aria-labelledby="install-title" className="py-14 sm:py-24">
          <Container data-reveal>
            <h2
              id="install-title"
              className="text-center text-[2rem] leading-[1.1] font-medium tracking-[-0.03em] text-foreground sm:text-5xl"
            >
              Try Kivo in your next project
            </h2>
            <InstallActions className="mt-9" />
          </Container>
        </section>
      </main>

      <footer className="mt-auto border-t border-border">
        <Container className="flex flex-col gap-5 py-10 text-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Logo size={18} />
            <span className="text-foreground">Kivo</span>
          </div>
          <ul className="flex flex-wrap items-center gap-6">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className={footerLink}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </footer>
    </div>
  );
}
