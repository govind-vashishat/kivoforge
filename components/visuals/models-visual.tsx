import { Plus } from "lucide-react";
import { Visual } from "@/components/visuals/primitives";
import { ProviderLogo, type Provider } from "@/components/visuals/provider-logos";
import { cn } from "@/lib/utils";

const providers: { id: Provider; name: string }[] = [
  { id: "openai", name: "OpenAI" },
  { id: "anthropic", name: "Anthropic" },
  { id: "deepseek", name: "DeepSeek" },
];

// Context windows and prices per million tokens, from models.dev (December 2026).
const models = [
  { name: "openai/gpt-6-luna", context: "1.05M", input: "$0.10", output: "$0.50" },
  { name: "anthropic/claude-sonnet-5-5", context: "1M", input: "$2.00", output: "$10.00" },
  { name: "anthropic/claude-haiku-5-5", context: "1M", input: "$0.10", output: "$0.50" },
  { name: "deepseek/deepseek-flash", context: "1.05M", input: "$0.15", output: "$0.60" },
];
const selected = 1;

const card = "rounded-2xl border border-border bg-surface";
const cols =
  "grid grid-cols-[minmax(0,1fr)_6ch_7ch] items-center gap-x-4 px-5 sm:grid-cols-[minmax(0,1fr)_7ch_7ch_8ch] sm:gap-x-6";

export function ModelsVisual() {
  return (
    <Visual
      fade={false}
      label="Two cards on a dotted panel. One lists the providers OpenAI, Anthropic and DeepSeek, with more coming. The other is the /model picker, listing four models with their context window and input and output price per million tokens."
      className="dot-grid relative rounded-[24px] border border-border bg-background p-4 sm:p-8 lg:h-[440px] lg:p-0"
    >
      <div className="flex flex-col gap-4 sm:gap-6 lg:block">
        <div className={cn(card, "p-5 sm:w-[280px] lg:absolute lg:top-14 lg:left-[7%] lg:w-[25%]")}>
          <p className="text-xs text-faint">Providers</p>
          <ul className="mt-4 space-y-3.5 text-[15px]">
            {providers.map((provider) => (
              <li key={provider.id} className="flex items-center gap-3 text-foreground">
                <ProviderLogo provider={provider.id} />
                {provider.name}
              </li>
            ))}
            <li className="flex items-center gap-3 text-faint">
              <span className="grid size-5 place-items-center rounded-full border border-dashed border-faint">
                <Plus className="size-3" />
              </span>
              More coming
            </li>
          </ul>
        </div>

        <div
          className={cn(
            card,
            "overflow-hidden font-mono text-xs leading-6 sm:text-[13px] lg:absolute lg:top-28 lg:right-[5%] lg:z-10 lg:w-[64%]",
          )}
        >
          <p className="flex items-center gap-[1ch] border-b border-border px-5 py-3">
            <span className="text-blue">❯</span>
            <span className="text-foreground">/model</span>
            <span className="h-[1.15em] w-[0.6em] bg-mute" />
          </p>
          <div className={cn(cols, "pt-3 pb-1 text-faint")}>
            <span>Model</span>
            <span className="hidden text-right sm:block">Context</span>
            <span className="text-right">Input</span>
            <span className="text-right">Output</span>
          </div>
          <ul className="pb-2">
            {models.map((model, i) => (
              <li
                key={model.name}
                className={cn(cols, "py-1.5", i === selected ? "bg-border text-foreground" : "text-mute")}
              >
                <span className="truncate">{model.name}</span>
                <span className="hidden text-right sm:block">{model.context}</span>
                <span className="text-right">{model.input}</span>
                <span className="text-right">{model.output}</span>
              </li>
            ))}
          </ul>
          <p className="border-t border-border px-5 py-3 text-faint">
            ↑↓ move · enter switch · esc cancel
          </p>
        </div>
      </div>
    </Visual>
  );
}
