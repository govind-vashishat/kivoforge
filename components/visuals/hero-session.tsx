import {
  BatteryFull,
  Check,
  CircleCheck,
  CircleDot,
  FileCode,
  Files,
  Folder,
  FolderOpen,
  Maximize2,
  Plus,
  Search,
  SquareTerminal,
  Wifi,
} from "lucide-react";
import { Logo } from "@/components/logo";
import { UnifiedDiff, type DiffLine } from "@/components/visuals/code";
import { KivoBanner } from "@/components/visuals/kivo-banner";
import { Key, Prompt, ToolLine, Visual } from "@/components/visuals/primitives";
import { cn } from "@/lib/utils";

const diff: DiffLine[] = [
  { t: "ctx", o: 7, n: 7, code: "export function convert(amount: number, from: Currency, to: Currency) {" },
  { t: "ctx", o: 8, n: 8, code: "  if (from === to) return amount;" },
  { t: "ctx", o: 9, n: 9, code: "  const rate = getRate(from, to);" },
  { t: "del", o: 10, code: "  const rounded = roundToCents(amount);" },
  { t: "del", o: 11, code: "  return rounded * rate;" },
  { t: "add", n: 10, code: "  // Round once, after conversion." },
  { t: "add", n: 11, code: "  const converted = amount * rate;" },
  { t: "add", n: 12, code: "  return roundToCents(converted);" },
  { t: "ctx", o: 12, n: 13, code: "}" },
  { t: "ctx", o: 13, n: 14, code: "" },
  { t: "ctx", o: 14, n: 15, code: "export function convertAll(amounts: number[], from: Currency, to: Currency) {" },
  { t: "ctx", o: 15, n: 16, code: "  return amounts.map((amount) => convert(amount, from, to));" },
  { t: "ctx", o: 16, n: 17, code: "}" },
];

const at = (seconds: number) => ({ "--d": `${seconds}s` }) as React.CSSProperties;

function Tool({ name, arg, start, run }: { name: string; arg: string; start: number; run: number }) {
  return (
    <ToolLine
      name={name}
      arg={arg}
      className="seq"
      dotClassName="seq-dot"
      style={{ ...at(start), "--run": `${run}s` } as React.CSSProperties}
    />
  );
}

function Stat() {
  return (
    <span className="font-mono">
      <span className="text-add">+3</span> <span className="text-del">−2</span>
    </span>
  );
}

function Pill({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex h-6 shrink-0 items-center gap-1.5 rounded-full border border-white/[0.06] bg-pill px-2.5 font-sans text-[11px] whitespace-nowrap text-strong",
        className,
      )}
    >
      {children}
    </span>
  );
}

const menus = ["File", "Edit", "View", "Window", "Help"];

function MenuBar() {
  return (
    <div className="flex h-7 items-center justify-between border-b border-white/[0.06] px-3 text-[11px] text-foreground sm:h-8 sm:px-4 sm:text-[13px]">
      <div className="flex items-center gap-3 sm:gap-5">
        <span className="font-semibold">Kivo</span>
        {menus.map((menu, i) => (
          <span key={menu} className={cn("text-strong", i > 1 && "hidden sm:inline")}>
            {menu}
          </span>
        ))}
      </div>
      <div className="flex items-center gap-2.5 text-strong sm:gap-4">
        <Wifi className="size-3 sm:size-3.5" />
        <BatteryFull className="size-3.5 sm:size-4" />
        <span>
          <span className="hidden sm:inline">Wed 17 Dec </span>9:41
        </span>
      </div>
    </div>
  );
}

const sessions = [
  "Add VAT to invoice totals",
  "Handle partial refunds",
  "Update the rates fixture",
  "Rename invoice fields",
  "Test empty invoices",
];

const projects = ["api", "web"];

function SideLabel({ children }: { children: string }) {
  return <p className="px-2.5 pt-5 pb-1.5 text-[11px] text-faint">{children}</p>;
}

function SideItem({
  icon: Icon,
  active,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  active?: boolean;
  children: React.ReactNode;
}) {
  return (
    <p
      className={cn(
        "flex h-8 items-center gap-2.5 rounded-lg px-2.5",
        active ? "bg-pill text-foreground" : "text-mute",
      )}
    >
      <Icon className={cn("size-3.5 shrink-0", active ? "text-mint" : "text-faint")} />
      <span className="truncate">{children}</span>
    </p>
  );
}

function Sidebar() {
  return (
    <aside className="hidden border-r border-white/[0.06] bg-graphite px-3 text-[13px] xl:block">
      <div className="flex h-12 items-center gap-2.5 px-2.5">
        <Logo size={16} />
        <span className="font-medium text-foreground">Kivo</span>
        <Search className="ml-auto size-3.5 text-mute" />
        <span className="grid size-6 place-items-center rounded-full border border-white/[0.06] bg-pill">
          <Plus className="size-3.5 text-strong" />
        </span>
      </div>

      <SideLabel>Sessions</SideLabel>
      <SideItem icon={CircleDot} active>
        Fix the failing currency test
      </SideItem>
      {sessions.map((session) => (
        <SideItem key={session} icon={CircleCheck}>
          {session}
        </SideItem>
      ))}

      <SideLabel>Projects</SideLabel>
      <SideItem icon={FolderOpen}>
        <span className="text-foreground">invoices</span>
      </SideItem>
      {projects.map((project) => (
        <SideItem key={project} icon={Folder}>
          {project}
        </SideItem>
      ))}
    </aside>
  );
}

function SessionPanel() {
  return (
    <section className="min-w-0 bg-panel">
      <header className="flex h-12 items-center gap-2.5 border-b border-white/[0.06] px-4 sm:px-6">
        <span className="size-1.5 shrink-0 rounded-full bg-mint" />
        <p className="truncate text-[13px] font-medium text-foreground">
          Fix the failing currency test
        </p>
        <Pill className="ml-auto">
          <span className="size-1.5 rounded-full bg-mint" />
          claude-sonnet-5-5
        </Pill>
      </header>

      <div className="px-4 pt-6 pb-20 font-mono text-xs leading-6 sm:px-6 sm:text-[13px]">
        <KivoBanner cwd="~/projects/invoices" className="seq mb-6" style={at(0.05)} />
        <Prompt className="seq" style={at(0.3)}>
          fix the failing currency conversion test
        </Prompt>

        <div className="mt-5">
          <Tool name="read_file" arg="src/invoice.ts" start={0.8} run={0.6} />
          <Tool name="read_file" arg="src/currency.ts" start={1.4} run={0.6} />
        </div>

        <div className="seq mt-5" style={at(2)}>
          <p>
            <span className="text-strong">Changed 1 file</span>{" "}
            <span className="text-add">+3</span> <span className="text-del">−2</span>
          </p>
          <p className="text-mute">src/currency.ts</p>
        </div>

        <p className="seq mt-3 flex flex-wrap items-center gap-x-[1ch]" style={at(2.6)}>
          <span className="mr-[1ch] font-bold text-foreground">Apply this change?</span>
          <Key primary>y</Key>
          <span className="text-mute">yes</span>
          <Key>n</Key>
          <span className="text-mute">no</span>
          <Key>a</Key>
          <span className="text-mute">yes to all</span>
        </p>

        <div className="mt-5">
          <Tool name="edit_file" arg="src/currency.ts" start={3.2} run={0.4} />
          <Tool name="bash" arg="bun test" start={3.6} run={1.2} />
        </div>
        <p className="seq mt-2 pl-[2ch] text-add" style={at(4.8)}>
          ✓ 12 tests passed
        </p>
        <p className="seq mt-5 max-w-[60ch] text-strong" style={at(5.2)}>
          Fixed rounding in convert(): amounts were rounded before applying the exchange rate.
          Rounding now happens once, after conversion.
        </p>
        <p className="seq mt-5 flex gap-[1ch]" style={at(5.8)}>
          <span className="font-bold text-mint">❯</span>
          <span className="h-[1.15em] w-[0.6em] translate-y-[0.3em] bg-foreground" />
        </p>
      </div>
    </section>
  );
}

const tests = ["src/currency.test.ts", "src/invoice.test.ts", "src/rates.test.ts"];

function DiffPanel() {
  return (
    <section className="hidden min-w-0 border-l border-white/[0.06] bg-panel lg:block">
      <header className="flex h-12 items-center gap-1.5 border-b border-white/[0.06] px-3 text-[12px]">
        <span className="flex h-7 items-center gap-2 rounded-lg bg-pill px-2.5 text-foreground">
          <FileCode className="size-3.5 text-mint" />
          Diff
          <Stat />
        </span>
        <span className="flex h-7 items-center gap-2 px-2.5 text-mute">
          <SquareTerminal className="size-3.5" />
          Terminal
        </span>
        <span className="flex h-7 items-center gap-2 px-2.5 text-mute">
          <Files className="size-3.5" />
          Files
        </span>
        <Maximize2 className="mr-1.5 ml-auto size-3.5 text-faint" />
      </header>

      <div className="px-5 pt-5 pb-20">
        <p className="text-[15px] font-medium text-foreground">Round once, after conversion</p>
        <p className="mt-1 font-mono text-[11px] text-faint">~/projects/invoices · src/currency.ts</p>

        <div className="mt-4 flex flex-wrap gap-2">
          <Pill>
            <Check className="size-3 text-add" />
            12 tests passed
          </Pill>
          <Pill>
            <CircleCheck className="size-3 text-mint" />
            Approved
          </Pill>
          <Pill>
            1 file
            <Stat />
          </Pill>
        </div>

        <div className="mt-5 overflow-hidden rounded-xl border border-white/[0.06] bg-graphite">
          <div className="flex h-9 items-center justify-between border-b border-white/[0.06] px-3.5 font-mono text-[11px]">
            <span className="text-strong">src/currency.ts</span>
            <Stat />
          </div>
          <div className="overflow-hidden font-mono text-[11px] leading-[22px]">
            <UnifiedDiff lines={diff} />
          </div>
        </div>

        <div className="mt-3 overflow-hidden rounded-xl border border-white/[0.06] bg-graphite font-mono text-[11px] leading-[22px]">
          <div className="flex h-9 items-center justify-between border-b border-white/[0.06] px-3.5">
            <span className="text-strong">bun test</span>
            <span className="text-add">12 passed</span>
          </div>
          <div className="px-3.5 py-2">
            {tests.map((test) => (
              <p key={test}>
                <span className="text-add">✓ </span>
                <span className="text-mute">{test}</span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function HeroSession() {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute inset-x-0 -top-28 -z-10 h-[80%] sm:-inset-x-6"
      />
      <Visual
        label="The Kivo app: a sidebar of recent sessions, a session where Kivo reads two files, proposes a change to src/currency.ts and waits for approval, then runs the tests and reports that 12 tests passed, and a panel with the diff."
        className="relative rounded-[18px] border border-white/[0.08] bg-graphite sm:rounded-[22px]"
      >
        <div className="frame-light absolute inset-x-10 top-0 h-px sm:inset-x-24" />
        <MenuBar />
        <div className="grid lg:grid-cols-2 xl:grid-cols-[232px_minmax(0,1fr)_minmax(0,1fr)]">
          <Sidebar />
          <SessionPanel />
          <DiffPanel />
        </div>
      </Visual>
    </div>
  );
}
