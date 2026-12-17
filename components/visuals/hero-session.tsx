import { UnifiedDiff, type DiffLine } from "@/components/visuals/code";
import { KivoBanner } from "@/components/visuals/kivo-banner";
import { Prompt, ToolLine, Visual, Window } from "@/components/visuals/primitives";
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

function Key({ children, primary }: { children: string; primary?: boolean }) {
  return (
    <span
      className={cn(
        "px-[1ch] font-bold",
        primary ? "bg-blue text-background" : "bg-key text-foreground",
      )}
    >
      {children}
    </span>
  );
}

export function HeroSession() {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute inset-x-0 -top-32 -z-10 h-80"
      />
      <Visual
        label="A Kivo session in a terminal: the startup banner, the task, two files read, the proposed diff to src/currency.ts with an approval prompt, then the tests passing and Kivo's summary of the fix."
        className="rounded-[24px] border border-border bg-surface p-1.5 sm:p-2"
      >
        <div className="hero-backdrop rounded-[18px] px-3 pt-6 sm:px-10 sm:pt-12 lg:px-16 lg:pt-16">
          <Window
            title="~/projects/invoices"
            className="shadow-xl shadow-black/30"
            bodyClassName="px-5 pt-6 pb-16 sm:px-8 sm:pt-8"
          >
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
              <div className="overflow-hidden">
                <UnifiedDiff lines={diff} />
              </div>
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
              Fixed rounding in convert(): amounts were rounded before applying the exchange
              rate. Rounding now happens once, after conversion.
            </p>
            <p className="seq mt-5 flex gap-[1ch]" style={at(5.8)}>
              <span className="font-bold text-blue">❯</span>
              <span className="h-[1.15em] w-[0.6em] translate-y-[0.3em] bg-foreground" />
            </p>
          </Window>
        </div>
      </Visual>
    </div>
  );
}
