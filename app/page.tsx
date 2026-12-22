import { InstallButton } from "@/components/copy-install";
import { Container, FeatureSection, GitHubButton } from "@/components/layout";
import { Evals } from "@/components/evals";
import { Features } from "@/components/features";
import { Logo } from "@/components/logo";
import { SiteNav } from "@/components/site-nav";
import { HeroSession } from "@/components/visuals/hero-session";
import { ModelsVisual } from "@/components/visuals/models-visual";
import { site } from "@/lib/site";

const at = (seconds: number) => ({ "--d": `${seconds}s` }) as React.CSSProperties;

const footerLink = "transition-colors hover:text-mute";

const footerLinks = [
  { label: "GitHub", href: site.repo },
  { label: "npm", href: site.npm },
  { label: "README", href: site.readme },
  { label: "MIT license", href: site.license },
];

export default function Home() {
  return (
    <div className="relative isolate flex min-h-full flex-col">
      <SiteNav />

      <main id="top">
        <section aria-labelledby="hero-title" className="relative isolate pt-24 sm:pt-32">
          <div aria-hidden="true" className="hero-backdrop absolute inset-x-0 top-0 -z-10 h-[1100px]" />
          <Container className="flex flex-col items-center text-center">
            <h1
              id="hero-title"
              style={at(0)}
              className="fade-in max-w-[20ch] text-[2.5rem] leading-[1.06] font-semibold tracking-[-0.04em] text-balance text-foreground sm:text-[3.5rem] lg:text-[4.25rem]"
            >
              Introducing Kivo
              <span className="block text-mute">
                A terminal coding agent <br className="hidden sm:block" />
                you can read in an afternoon.
              </span>
            </h1>
            <p
              style={at(0.12)}
              className="fade-in mt-7 max-w-[46ch] text-lg leading-relaxed text-balance text-mute"
            >
              Describe a task. Kivo reads your code, edits files and runs your tests until
              it&apos;s done.
            </p>
            <div style={at(0.24)} className="fade-in mt-10 flex flex-wrap justify-center gap-3">
              <InstallButton />
              <GitHubButton />
            </div>
          </Container>
          <Container className="max-w-[1320px]">
            <div className="fade-in mt-16 sm:mt-20" style={at(0.36)}>
              <HeroSession />
            </div>
          </Container>
        </section>

        <FeatureSection
          id="features"
          label="features"
          title="How Kivo works"
          description="It reads your code, edits files and runs commands, then uses the results to decide what to do next."
        >
          <Features />
        </FeatureSection>

        <FeatureSection
          id="models"
          label="models"
          title="Use any model"
          description="OpenAI, Anthropic or DeepSeek. Switch with /model and the conversation carries over, even across providers."
        >
          <ModelsVisual />
        </FeatureSection>

        <FeatureSection
          id="evals"
          label="evals"
          title="Measured with evals"
          description="Six small projects with known bugs, each with a test that checks the fix, run five times on every model."
        >
          <Evals />
        </FeatureSection>

        <section id="install" aria-labelledby="install-title" className="py-24 sm:py-36">
          <Container data-reveal className="flex flex-col items-center text-center">
            <h2
              id="install-title"
              className="max-w-[16ch] text-4xl leading-[1.05] font-medium tracking-[-0.04em] text-balance text-foreground sm:text-5xl lg:text-[3.5rem]"
            >
              Try Kivo in your next project
            </h2>
            <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-balance">
              Install it with npm, set an API key for OpenAI, Anthropic or DeepSeek, and run{" "}
              <code className="font-mono text-[0.9em] text-foreground">kivo</code> in your project
              folder.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <InstallButton />
              <GitHubButton />
            </div>
          </Container>
        </section>
      </main>

      <footer className="mt-auto border-t border-border">
        <Container className="flex flex-col gap-4 py-8 text-[13px] text-faint sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <Logo size={16} />
            <span className="text-mute">Kivo</span>
          </div>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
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
