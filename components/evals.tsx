import { cn } from "@/lib/utils";

const results = [
  { model: "openai/gpt-6-luna", passed: "29/29", steps: 42, cost: "$0.008" },
  { model: "deepseek/deepseek-flash", passed: "30/30", steps: 35, cost: "$0.012" },
  { model: "anthropic/claude-haiku-5-5", passed: "30/30", steps: 28, cost: "$0.017" },
];

const cell = "px-2.5 first:pl-4 last:pr-4 sm:px-6 sm:first:pl-7 sm:last:pr-7";
const num = "text-right font-mono tabular-nums";

function ModelName({ model }: { model: string }) {
  const [provider, name] = model.split("/");
  return (
    <>
      <span className="block text-faint sm:inline">{provider}/</span>
      {name}
    </>
  );
}

export function Evals() {
  return (
    <div className="min-w-0">
      <div className="overflow-x-auto rounded-2xl border border-border bg-surface">
        <table className="w-full text-sm">
          <caption className="sr-only">
            Eval results across models: sandboxes passed, steps and cost
          </caption>
          <thead>
            <tr className="h-12 text-xs text-faint">
              <th scope="col" className={cn(cell, "text-left font-normal")}>Model</th>
              <th scope="col" className={cn(cell, "text-right font-normal")}>Passed</th>
              <th scope="col" className={cn(cell, "text-right font-normal")}>Steps</th>
              <th scope="col" className={cn(cell, "text-right font-normal")}>Cost</th>
            </tr>
          </thead>
          <tbody>
            {results.map((row) => (
              <tr key={row.model} className="h-16 border-t border-border">
                <th
                  scope="row"
                  className={cn(cell, "text-left font-mono text-xs font-normal whitespace-nowrap text-foreground sm:text-sm")}
                >
                  <ModelName model={row.model} />
                </th>
                <td className={cn(cell, num, "text-add")}>{row.passed}</td>
                <td className={cn(cell, num, "text-foreground")}>{row.steps}</td>
                <td className={cn(cell, num, "text-foreground")}>{row.cost}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-5 max-w-[72ch] text-sm leading-relaxed text-faint">
        Same Kivo commit, low reasoning, 5 runs of each sandbox per model. Each figure is for
        one run of all six sandboxes. Cost is the number to compare across providers. One
        gpt-6-luna run timed out and isn&apos;t counted.
      </p>
    </div>
  );
}
