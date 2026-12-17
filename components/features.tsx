import { ToolLine } from "@/components/visuals/primitives";
import { cn } from "@/lib/utils";

function DiffRow({ type, line, code }: { type: "add" | "del"; line: number; code: string }) {
  const add = type === "add";
  return (
    <p className={cn("flex whitespace-pre", add ? "bg-add-bg" : "bg-del-bg")}>
      <span className="w-[3ch] text-right text-faint">{add ? "" : line}</span>
      <span className="w-[4ch] text-right text-faint">{add ? line : ""}</span>
      <span className={cn("w-[3ch] text-center", add ? "text-add" : "text-del")}>
        {add ? "+" : "−"}
      </span>
      <span className="text-strong">{code}</span>
    </p>
  );
}

function AgentsLine({ children }: { children: string }) {
  return (
    <p>
      <span className="text-faint">- </span>
      <span className="text-strong">{children}</span>
    </p>
  );
}

const features = [
  {
    title: "Works in your project",
    text: "It reads and searches your files before it changes anything.",
    snippet: (
      <>
        <ToolLine name="read_file" arg="src/invoice.ts" />
        <ToolLine name="read_file" arg="src/currency.ts" />
      </>
    ),
  },
  {
    title: "Edits you can review",
    text: "Every change is shown as a diff and waits for your approval.",
    snippet: (
      <>
        <DiffRow type="del" line={12} code="return total;" />
        <DiffRow type="add" line={12} code="return round(total);" />
      </>
    ),
  },
  {
    title: "Checks its own work",
    text: "It runs your tests, reads the output and keeps going until the task is done.",
    snippet: (
      <>
        <ToolLine name="bash" arg="bun test" />
        <p className="pl-[2ch] text-add">✓ 12 tests passed</p>
      </>
    ),
  },
  {
    title: "Follows your AGENTS.md",
    text: "It reads your project's instructions from AGENTS.md, the file other coding agents use too.",
    snippet: (
      <>
        <AgentsLine>Run tests with bun test</AgentsLine>
        <AgentsLine>Use named exports</AgentsLine>
        <AgentsLine>{"Don't touch migrations/"}</AgentsLine>
      </>
    ),
  },
];

export function Features() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {features.map((feature) => (
        <li key={feature.title} className="rounded-2xl border border-border bg-surface p-5">
          <div
            aria-hidden="true"
            className="flex h-[104px] flex-col justify-center gap-0.5 overflow-hidden rounded-xl border border-border bg-background px-4 font-mono text-xs leading-5 whitespace-nowrap xl:text-[11px]"
          >
            {feature.snippet}
          </div>
          <h3 className="mt-5 text-[17px] font-medium text-foreground">{feature.title}</h3>
          <p className="mt-1.5 text-[15px] leading-relaxed">{feature.text}</p>
        </li>
      ))}
    </ul>
  );
}
