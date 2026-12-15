import {
  Container,
  FeatureGrid,
  FeatureSection,
  InstallActions,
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
          title="How Kivo works"
          description="Kivo reads and edits files in your project, runs shell commands, and uses the results to decide what to do next."
          href={`${site.repo}#how-it-works`}
        >
          <FeatureGrid items={features} />
        </FeatureSection>

        <FeatureSection
          id="models"
          title="Use any model"
          description="Kivo works with models from OpenAI, Anthropic and DeepSeek. Pick one when you start, or switch in the middle of a conversation."
          href={`${site.repo}#choosing-a-model`}
        >
          <FeatureGrid items={modelFeatures} />
        </FeatureSection>

        <FeatureSection
          id="evals"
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
