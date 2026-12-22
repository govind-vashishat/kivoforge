import { ChevronDown, ChevronRight, FileText } from "lucide-react";
import { Key } from "@/components/visuals/primitives";
import { cn } from "@/lib/utils";

const fadeDown = "[mask-image:linear-gradient(to_bottom,#000_40%,transparent_95%)]";
const lifted = "shadow-[0_24px_60px_-12px_rgb(0_0_0/0.8)]";

const tree = [
  { name: "src", dir: true, depth: 0 },
  { name: "invoice.ts", read: true, depth: 1 },
  { name: "currency.ts", read: true, depth: 1 },
  { name: "rates.ts", depth: 1 },
  { name: "types.ts", depth: 1 },
  { name: "format.ts", depth: 1 },
  { name: "tests", dir: true, closed: true, depth: 0 },
  { name: "AGENTS.md", depth: 0 },
];

function FileTree() {
  return (
    <div className={cn("w-[240px] font-mono text-[13px] leading-8", fadeDown)}>
      <p className="text-faint">~/projects/invoices</p>
      {tree.map((file) => {
        const Chevron = file.closed ? ChevronRight : ChevronDown;
        return (
          <p
            key={file.name}
            className={cn(
              "flex w-fit items-center gap-2.5 rounded-lg pr-3",
              file.depth ? "pl-5" : "pl-1",
              file.read ? cn("my-1 bg-[#1e1f23] text-foreground", lifted) : "text-faint",
            )}
          >
            {file.dir ? (
              <Chevron className="size-3.5" />
            ) : (
              <span
                className={cn("size-1.5 rounded-full", file.read ? "bg-foreground" : "bg-transparent")}
              />
            )}
            {file.dir ? `${file.name}/` : file.name}
          </p>
        );
      })}
    </div>
  );
}

const diff = [
  { t: "ctx", n: 10, code: "export function total(items) {" },
  { t: "ctx", n: 11, code: "  const total = sum(items);" },
  { t: "del", n: 12, code: "  return total;" },
  { t: "add", n: 12, code: "  return round(total);" },
  { t: "ctx", n: 13, code: "}" },
] as const;

function DiffCard({ className, children }: { className?: string; children?: React.ReactNode }) {
  return (
    <div className={cn("rounded-2xl border border-white/[0.07] bg-[#17181c]", className)}>
      <div className="flex h-11 items-center gap-3 border-b border-border px-5 text-mute">
        src/invoice.ts
        <span className="ml-auto text-add">+1</span>
        <span className="text-del">−1</span>
      </div>
      {children}
    </div>
  );
}

function StackedDiffs() {
  return (
    <div className="relative w-[min(100%,520px)] font-mono text-xs leading-7 sm:text-[13px]">
      <DiffCard className="absolute inset-x-10 -top-8 h-full opacity-40" />
      <DiffCard className="absolute inset-x-5 -top-4 h-full opacity-70" />
      <DiffCard className={cn("relative", lifted)}>
        <div className="py-3">
          {diff.map((line, i) => (
            <p
              key={i}
              className={cn(
                "flex px-5 whitespace-pre",
                line.t === "del" && "bg-del-bg",
                line.t === "add" && "bg-add-bg",
              )}
            >
              <span className="w-[3ch] shrink-0 text-faint">{line.n}</span>
              <span
                className={cn(
                  "w-[2ch] shrink-0",
                  line.t === "del" ? "text-del" : line.t === "add" ? "text-add" : "text-faint",
                )}
              >
                {line.t === "del" ? "−" : line.t === "add" ? "+" : ""}
              </span>
              <span className={line.t === "ctx" ? "text-mute" : "text-foreground"}>{line.code}</span>
            </p>
          ))}
        </div>
        <p className="flex flex-wrap items-center gap-x-[1ch] border-t border-border px-5 py-3.5">
          <span className="mr-[1ch] font-bold text-foreground">
            Apply<span className="hidden sm:inline"> this change</span>?
          </span>
          <Key primary>y</Key>
          <span className="text-mute">yes</span>
          <Key>n</Key>
          <span className="text-mute">no</span>
          <Key>a</Key>
          <span className="hidden text-mute sm:inline">yes to all</span>
        </p>
      </DiffCard>
    </div>
  );
}

const testFiles = [
  "currency.test.ts",
  "invoice.test.ts",
  "rates.test.ts",
  "format.test.ts",
  "totals.test.ts",
  "refunds.test.ts",
];

function TestRun() {
  return (
    <div className="relative w-[240px]">
      <p
        className={cn(
          "mx-auto mb-5 flex h-11 w-fit items-center gap-2.5 rounded-full border border-white/[0.08] bg-[#1e1f23] px-5 text-sm whitespace-nowrap text-foreground",
          lifted,
        )}
      >
        <span className="text-add">✓</span>
        12 tests passed
      </p>
      <ul className={cn("h-[150px] pl-4 font-mono text-[13px] leading-8", fadeDown)}>
        {testFiles.map((file) => (
          <li key={file} className="text-faint">
            <span className="text-add/70">✓ </span>
            {file}
          </li>
        ))}
      </ul>
    </div>
  );
}

const instructions = [
  "Run tests with bun test",
  "Use named exports",
  "Don't touch migrations/",
  "Keep functions small",
  "Prefer early returns",
];

function AgentsDoc() {
  return (
    <div className="relative w-[min(100%,400px)]">
      <div className="absolute inset-0 translate-x-6 -translate-y-6 rotate-[4deg] rounded-2xl border border-white/[0.05] bg-[#0f1013]" />
      <div className="absolute inset-0 translate-x-3 -translate-y-3 rotate-2 rounded-2xl border border-white/[0.06] bg-[#131417]" />
      <div className={cn("relative rounded-2xl border border-white/[0.07] bg-[#17181c] p-6", lifted)}>
        <span className="grid size-9 place-items-center rounded-lg bg-[#7f9cb8]/12">
          <FileText className="size-4 text-[#7f9cb8]" />
        </span>
        <p className="mt-4 text-lg font-medium text-foreground">AGENTS.md</p>
        <p className="mt-0.5 text-sm text-faint">Project instructions</p>
        <ol className={cn("mt-4 h-[100px] text-sm leading-7 text-mute", fadeDown)}>
          {instructions.map((line, i) => (
            <li key={line}>
              <span className="text-faint">{i + 1}. </span>
              {line}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

const features = [
  {
    title: "Edits you can review",
    text: "Every change is shown as a diff and waits for your approval.",
    visual: <StackedDiffs />,
    wide: true,
  },
  {
    title: "Works in your project",
    text: "It reads your files before it changes anything.",
    visual: <FileTree />,
  },
  {
    title: "Checks its own work",
    text: "It runs your tests and reads the results.",
    visual: <TestRun />,
  },
  {
    title: "Follows your AGENTS.md",
    text: "It reads the instructions your project already has.",
    visual: <AgentsDoc />,
    wide: true,
  },
];

export function Features() {
  return (
    <ul className="grid gap-4 lg:grid-cols-12">
      {features.map((feature) => (
        <li
          key={feature.title}
          className={cn(
            "relative flex flex-col overflow-hidden rounded-3xl border border-white/[0.06] bg-[radial-gradient(ellipse_70%_60%_at_50%_70%,rgb(255_255_255/0.035),transparent_70%),linear-gradient(180deg,var(--card-top),var(--card-bottom))] shadow-[inset_0_1px_0_rgb(255_255_255/0.05)] sm:min-h-[480px]",
            feature.wide ? "lg:col-span-7" : "lg:col-span-5",
          )}
        >
          <div className="px-7 pt-7 sm:px-9 sm:pt-9">
            <h3 className="text-xl font-medium tracking-[-0.01em] text-foreground">
              {feature.title}
            </h3>
            <p className="mt-2 max-w-[36ch] text-[15px] leading-relaxed text-mute">{feature.text}</p>
          </div>
          <div
            aria-hidden="true"
            className="flex flex-1 items-center justify-center px-6 pt-14 pb-10 select-none sm:pt-10"
          >
            {feature.visual}
          </div>
        </li>
      ))}
    </ul>
  );
}
