import { DiffStat, UnifiedDiff, type DiffLine } from "@/components/visuals/code";
import { KivoBanner } from "@/components/visuals/kivo-banner";
import { Prompt, ToolLine, Visual, Window } from "@/components/visuals/primitives";

// [tool, argument, start (s), run time (s)]
const steps = [
  ["read_file", "src/invoice.ts", 1.0, 0.8],
  ["read_file", "src/currency.ts", 1.8, 0.8],
  ["edit_file", "src/currency.ts", 2.6, 1.2],
  ["run_bash", "bun test", 3.8, 1.6],
] as const;

const diff: DiffLine[] = [
  { t: "ctx", o: 1, n: 1, code: 'import { getRate } from "./rates";' },
  { t: "ctx", o: 2, n: 2, code: 'import type { Currency } from "./types";' },
  { t: "ctx", o: 3, n: 3, code: "" },
  { t: "ctx", o: 4, n: 4, code: "const roundToCents = (value: number) =>" },
  { t: "ctx", o: 5, n: 5, code: "  Math.round(value * 100) / 100;" },
  { t: "ctx", o: 6, n: 6, code: "" },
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

export function HeroSession() {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute inset-x-0 -top-32 -z-10 h-80"
      />
      <Visual
        label="A Kivo session in a terminal: after the startup banner, Kivo reads two files, edits src/currency.ts, runs the tests, and reports that 12 tests passed. A panel beside it shows the diff."
        className="rounded-[24px] border border-border bg-surface p-1.5 sm:p-2"
      >
        <div className="hero-backdrop rounded-[18px] px-3 pt-6 sm:px-10 sm:pt-12 lg:px-16 lg:pt-16">
          <Window
            title="~/projects/invoices"
            className="shadow-xl shadow-black/30"
            bodyClassName="grid gap-8 px-5 pt-6 pb-16 sm:px-8 sm:pt-8 lg:grid-cols-[1fr_1.15fr] lg:gap-10 lg:pr-0 lg:pb-24"
          >
            <div className="min-w-0">
              <KivoBanner cwd="~/projects/invoices" className="seq mb-8" style={at(0.05)} />
              <Prompt className="seq" style={at(0.2)}>
                fix the failing currency conversion test
              </Prompt>
              <div className="mt-6">
                {steps.map(([name, arg, start, run], i) => (
                  <ToolLine
                    key={i}
                    name={name}
                    arg={arg}
                    className="seq"
                    dotClassName="seq-dot"
                    style={{ ...at(start), "--run": `${run}s` } as React.CSSProperties}
                  />
                ))}
              </div>
              <p className="seq mt-6 text-add" style={at(5.4)}>
                ✓ 12 tests passed
              </p>
              <p className="seq mt-6 max-w-[52ch] text-strong" style={at(5.8)}>
                Fixed rounding in convert(): amounts were rounded before applying the
                exchange rate. Rounding now happens once, after conversion.
              </p>
              <p className="seq mt-6 flex gap-[1ch]" style={at(6.4)}>
                <span className="text-blue">❯</span>
                <span className="h-[1.15em] w-[0.6em] translate-y-[0.3em] bg-mute" />
              </p>
            </div>

            <div
              className="seq min-w-0 overflow-hidden rounded-xl border border-border bg-surface lg:rounded-r-none lg:border-r-0"
              style={at(3.8)}
            >
              <div className="flex h-11 items-center gap-4 border-b border-border px-4">
                <p className="text-strong">src/currency.ts</p>
                <DiffStat added={3} removed={2} />
              </div>
              <UnifiedDiff lines={diff} />
            </div>
          </Window>
        </div>
      </Visual>
    </div>
  );
}
