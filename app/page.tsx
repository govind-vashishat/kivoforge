import { CopyInstall } from "@/components/copy-install";
import {
  Container,
  FeatureGrid,
  FeatureSection,
  InstallActions,
  PrimaryActions,
  type Feature,
} from "@/components/layout";
import { Evals } from "@/components/evals";
import { Logo } from "@/components/logo";
import { SiteNav } from "@/components/site-nav";
import { HeroSession } from "@/components/visuals/hero-session";
import { site } from "@/lib/site";

const features: Feature[] = [
  {
    title: "Works in your project",
    text: "Run Kivo from the root of your project. It reads and searches your files before it changes anything.",
  },
  {
    title: "Edits you can review",
    text: "Every change is shown as a diff and waits for your approval. Edits are exact replacements, so one that doesn't match fails instead of landing in the wrong place.",
  },
  {
    title: "Checks its own work",
    text: "Kivo runs your tests, reads the output, and keeps going until the task is done.",
  },
  {
    title: "Follows your AGENTS.md",
    text: "Kivo reads project instructions from AGENTS.md in the project root: test commands, style rules, folders not to touch. It's the same file other coding agents use.",
  },
];

const modelFeatures: Feature[] = [
  {
    title: "Three providers",
    text: "OpenAI, Anthropic and DeepSeek. Set the API key for the one you want to use; you only need one.",
  },
  {
    title: "Pick with /model",
    text: "/model opens a list of models you can filter by typing, with each one's context window and price from models.dev.",
  },
  {
    title: "Switch mid-conversation",
    text: "The conversation carries over when you switch models, even to a different provider.",
  },
  {
    title: "Set the reasoning effort",
    text: "/reasoning sets how much the model reasons, from none to max.",
  },
];

const at = (seconds: number) => ({ "--d": `${seconds}s` }) as React.CSSProperties;

const footerLink ="text-mute transition-colors hover:text-foreground";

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
        <section aria-labelledby="hero-title" className="pt-20 pb-16 sm:pt-28 sm:pb-24">
          <Container className="flex flex-col items-center text-center">
            <a
              href={site.releases}
              className="fade-in flex items-center gap-2.5 text-[15px] text-mute transition-colors hover:text-foreground"
            >
              <span className="size-1.5 rounded-full bg-blue" aria-hidden="true" />
              <span className="font-mono text-foreground">{site.version}</span>
              <span className="h-3.5 w-px bg-border" aria-hidden="true" />
              Use any model
              <span aria-hidden="true">→</span>
            </a>
            <h1
              id="hero-title"
              style={at(0.08)}
              className="fade-in mt-7 max-w-[14ch] text-[2.75rem] leading-[1] font-semibold tracking-[-0.045em] text-balance text-foreground sm:text-6xl lg:text-[5.25rem]"
            >
              The open-source coding agent for your terminal
            </h1>
            <p
              style={at(0.16)}
              className="fade-in mt-7 max-w-[44ch] text-lg leading-relaxed text-balance sm:text-xl"
            >
              Describe a task, and Kivo reads your code, edits files, and runs
              your tests until it&apos;s done.
            </p>
            <div style={at(0.24)} className="fade-in mt-10 flex flex-col items-center gap-5">
              <PrimaryActions />
              <CopyInstall />
              <p className="text-sm text-faint">
                Needs an API key for OpenAI, Anthropic or DeepSeek.
              </p>
            </div>
          </Container>
          <Container>
            <div className="fade-in mt-16 sm:mt-20" style={at(0.36)}>
              <HeroSession />
            </div>
          </Container>
        </section>

        <FeatureSection
          id="features"
          number="01"
          label="Features"
          title="How Kivo works"
          description="Kivo reads and edits files in your project, runs shell commands, and uses the results to decide what to do next."
          href={`${site.repo}#how-it-works`}
        >
          <FeatureGrid items={features} />
        </FeatureSection>

        <FeatureSection
          id="models"
          number="02"
          label="Models"
          title="Use any model"
          description="Kivo works with models from OpenAI, Anthropic and DeepSeek. Pick one when you start, or switch in the middle of a conversation."
          href={`${site.repo}#choosing-a-model`}
        >
          <FeatureGrid items={modelFeatures} />
        </FeatureSection>

        <FeatureSection
          id="evals"
          number="03"
          label="Evals"
          title="Measured with evals"
          description="Kivo is tested against six small projects, each with a known bug and a test that checks the fix. Every run records whether it passed, the steps it took, and what it cost."
          href={`${site.repo}#evaluation`}
        >
          <Evals />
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
