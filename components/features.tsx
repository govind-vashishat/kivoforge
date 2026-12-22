import { FileText } from "lucide-react";
import { Key, ToolLine } from "@/components/visuals/primitives";
import { cn } from "@/lib/utils";

function Card({ title, children }: { title: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="relative w-[236px]">
      <div className="absolute inset-x-6 -top-4 h-full rounded-xl border border-border bg-panel" />
      <div className="absolute inset-x-3 -top-2 h-full rounded-xl border border-border bg-surface/60" />
      <div className="relative rounded-xl border border-border bg-surface shadow-2xl shadow-black/60">
        <div className="flex h-9 items-center gap-2 border-b border-border px-3.5 text-foreground">
          {title}
        </div>
        <div className="flex flex-col gap-0.5 px-3.5 py-3">{children}</div>
      </div>
    </div>
  );
}

function DiffRow({ type, line, code }: { type: "add" | "del"; line: number; code: string }) {
  const add = type === "add";
  return (
    <p className={cn("-mx-3.5 flex px-3.5 whitespace-pre", add ? "bg-add-bg" : "bg-del-bg")}>
      <span className="w-[3ch] text-right text-faint">{line}</span>
      <span className={cn("w-[3ch] text-center", add ? "text-add" : "text-del")}>
        {add ? "+" : "−"}
      </span>
      <span className="text-foreground">{code}</span>
    </p>
  );
}

function Pass({ children }: { children: string }) {
  return (
    <p>
      <span className="text-add">✓ </span>
      <span className="text-mute">{children}</span>
    </p>
  );
}

function AgentsLine({ children }: { children: string }) {
  return (
    <p>
      <span className="text-faint">- </span>
      <span className="text-foreground">{children}</span>
    </p>
  );
}

const features = [
  {
    title: "Works in your project",
    text: "It reads and searches your files before it changes anything.",
    visual: (
      <Card title="~/projects/invoices">
        <ToolLine name="read_file" arg="src/invoice.ts" />
        <ToolLine name="read_file" arg="src/currency.ts" />
        <ToolLine name="read_file" arg="src/rates.ts" />
        <ToolLine name="read_file" arg="src/types.ts" />
      </Card>
    ),
  },
  {
    title: "Edits you can review",
    text: "Every change is shown as a diff and waits for your approval.",
    visual: (
      <Card
        title={
          <>
            src/invoice.ts
            <span className="ml-auto text-add">+1</span>
            <span className="text-del">−1</span>
          </>
        }
      >
        <DiffRow type="del" line={12} code="return total;" />
        <DiffRow type="add" line={12} code="return round(total);" />
        <p className="mt-3 flex gap-[1ch]">
          <Key primary>y</Key>
          <Key>n</Key>
          <Key>a</Key>
        </p>
      </Card>
    ),
  },
  {
    title: "Checks its own work",
    text: "It runs your tests, reads the output and keeps going until the task is done.",
    visual: (
      <Card title={<ToolLine name="bash" arg="bun test" />}>
        <Pass>src/invoice.test.ts</Pass>
        <Pass>src/currency.test.ts</Pass>
        <Pass>src/rates.test.ts</Pass>
        <p className="mt-2 text-add">12 tests passed</p>
      </Card>
    ),
  },
  {
    title: "Follows your AGENTS.md",
    text: "It reads your project's instructions from AGENTS.md, the file other coding agents use too.",
    visual: (
      <Card
        title={
          <>
            <FileText className="size-3.5 text-mute" />
            AGENTS.md
          </>
        }
      >
        <AgentsLine>Run tests with bun test</AgentsLine>
        <AgentsLine>Use named exports</AgentsLine>
        <AgentsLine>{"Don't touch migrations/"}</AgentsLine>
        <AgentsLine>Keep functions small</AgentsLine>
      </Card>
    ),
  },
];

export function Features() {
  return (
    <ul className="grid overflow-hidden rounded-2xl border border-border sm:grid-cols-2 xl:grid-cols-4">
      {features.map((feature) => (
        <li
          key={feature.title}
          className="border-border not-first:border-t sm:nth-2:border-t-0 sm:even:border-l xl:not-first:border-t-0 xl:not-first:border-l"
        >
          <div
            aria-hidden="true"
            className="flex h-56 items-start justify-center overflow-hidden px-6 pt-12 font-mono text-[11px] leading-5 whitespace-nowrap select-none [mask-image:radial-gradient(ellipse_100%_100%_at_50%_0%,#000_55%,transparent_92%)] sm:h-64"
          >
            {feature.visual}
          </div>
          <p className="px-6 pt-2 pb-7 text-[17px] leading-snug text-balance">
            <span className="font-medium text-foreground">{feature.title}.</span> {feature.text}
          </p>
        </li>
      ))}
    </ul>
  );
}
