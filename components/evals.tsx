import { cn } from "@/lib/utils";

const sandboxes = [
  ["01-syntax-error", "Fix a file that doesn't parse"],
  ["02-failing-test", "Fix an off-by-one error"],
  ["03-multi-file", "Fix wrong prices across files"],
  ["04-invoice-currency", "Trace a currency bug through a six-module invoicing system"],
  ["05-events-pipeline", "Find why a five-stage metrics pipeline disagrees with finance's numbers"],
  ["06-fulfillment-tickets", "Work through four tickets in an order fulfillment system without regressions"],
];

const results = [
  { model: "openai/gpt-6-luna", passed: "29/29", steps: 42, cost: "$0.008" },
  { model: "deepseek/deepseek-flash", passed: "30/30", steps: 35, cost: "$0.012" },
  { model: "anthropic/claude-haiku-5-5", passed: "30/30", steps: 28, cost: "$0.017" },
];

const panel = "overflow-x-auto rounded-[14px] border border-border bg-surface";
const caption = "px-5 pt-4 pb-3 text-left text-[15px] text-foreground sm:px-7";
const th = "h-10 px-5 text-left text-xs font-normal text-mute first:sm:pl-7 last:sm:pr-7";
const td = "h-12 border-t border-border px-5 first:sm:pl-7 last:sm:pr-7";
const num = "text-right tabular-nums";

export function Evals() {
  return (
    <div className="grid min-w-0 gap-6 [&>*]:min-w-0">
      <div className={panel}>
        <table className="w-full text-sm">
          <caption className={caption}>Sandboxes</caption>
          <thead>
            <tr>
              <th scope="col" className={th}>Sandbox</th>
              <th scope="col" className={th}>Task</th>
            </tr>
          </thead>
          <tbody>
            {sandboxes.map(([name, task]) => (
              <tr key={name}>
                <td className={cn(td, "font-mono whitespace-nowrap text-strong")}>{name}</td>
                <td className={td}>{task}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div>
        <div className={panel}>
          <table className="w-full text-sm">
            <caption className={caption}>Results across models</caption>
            <thead>
              <tr>
                <th scope="col" className={th}>Model</th>
                <th scope="col" className={cn(th, num)}>Passed</th>
                <th scope="col" className={cn(th, num)}>Steps</th>
                <th scope="col" className={cn(th, num)}>Cost</th>
              </tr>
            </thead>
            <tbody>
              {results.map((row) => (
                <tr key={row.model}>
                  <th scope="row" className={cn(td, "text-left font-mono font-normal whitespace-nowrap text-strong")}>
                    {row.model}
                  </th>
                  <td className={cn(td, num, "text-blue")}>{row.passed}</td>
                  <td className={cn(td, num)}>{row.steps}</td>
                  <td className={cn(td, num, "text-strong")}>{row.cost}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 max-w-[80ch] text-sm leading-relaxed">
          Same Kivo commit, low reasoning, 5 runs of each sandbox per model. Each figure is
          for one run of all six sandboxes. Cost is the number to compare across providers.
          One gpt-6-luna run timed out and isn&apos;t counted.
        </p>
      </div>
    </div>
  );
}
