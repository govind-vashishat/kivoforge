import { Plus } from "lucide-react";
import { Visual } from "@/components/visuals/primitives";
import { cn } from "@/lib/utils";

const providers = [
  { id: "openai", name: "OpenAI" },
  { id: "anthropic", name: "Anthropic" },
  { id: "deepseek", name: "DeepSeek" },
];
const focused = "anthropic";

// Context windows and prices per million tokens, from models.dev (December 2026).
const models = [
  { name: "openai/gpt-6-luna", context: "1.05M", input: "$0.10", output: "$0.50" },
  { name: "anthropic/claude-sonnet-5-5", context: "1M", input: "$2.00", output: "$10.00" },
  { name: "anthropic/claude-haiku-5-5", context: "1M", input: "$0.10", output: "$0.50" },
  { name: "deepseek/deepseek-flash", context: "1.05M", input: "$0.15", output: "$0.60" },
];
const selected = 1;

const tile = "flex size-16 shrink-0 items-center justify-center rounded-2xl border border-border sm:size-[72px]";
const cols =
  "grid grid-cols-[minmax(0,1fr)_6ch_7ch] items-center gap-x-4 px-5 sm:grid-cols-[minmax(0,1fr)_7ch_7ch_8ch] sm:gap-x-6";

export function ModelsVisual() {
  return (
    <Visual
      fade={false}
      label="The OpenAI, Anthropic and DeepSeek logos, with Anthropic in focus and a faint tile saying more are coming, next to the /model picker listing four models with their context window and input and output price per million tokens."
      className="overflow-hidden rounded-2xl border border-border"
    >
      <div className="grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div className="flex flex-col items-center justify-center gap-6 px-6 py-12 lg:py-0">
          <ul className="flex items-center gap-3">
            {providers.map((provider) => {
              const active = provider.id === focused;
              return (
                <li
                  key={provider.id}
                  className={cn(tile, active ? "bg-raised shadow-2xl shadow-black/60" : "bg-panel")}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- small static logo */}
                  <img
                    src={`/providers/${provider.id}.png`}
                    alt={provider.name}
                    width={32}
                    height={32}
                    className={cn("size-8 grayscale", active ? "brightness-150" : "opacity-30")}
                  />
                </li>
              );
            })}
          </ul>
          <p className="flex h-9 items-center gap-1.5 rounded-full border border-dashed border-border px-4 text-sm text-faint">
            <Plus className="size-3.5" />
            More coming
          </p>
        </div>

        <div className="border-t border-border bg-panel font-mono text-xs leading-6 sm:text-[13px] lg:border-t-0 lg:border-l">
          <p className="flex items-center gap-[1ch] border-b border-border px-5 py-3.5">
            <span className="text-foreground">❯</span>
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
                className={cn(cols, "py-1.5", i === selected ? "bg-raised text-foreground" : "text-mute")}
              >
                <span className="truncate">{model.name}</span>
                <span className="hidden text-right sm:block">{model.context}</span>
                <span className="text-right">{model.input}</span>
                <span className="text-right">{model.output}</span>
              </li>
            ))}
          </ul>
          <p className="border-t border-border px-5 py-3.5 text-faint">
            ↑↓ move · enter switch · esc cancel
          </p>
        </div>
      </div>
    </Visual>
  );
}
