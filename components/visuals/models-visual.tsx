import { Plus } from "lucide-react";
import { Visual } from "@/components/visuals/primitives";
import { cn } from "@/lib/utils";

const providers = [
  { id: "openai", name: "OpenAI" },
  { id: "anthropic", name: "Anthropic" },
  { id: "deepseek", name: "DeepSeek" },
];
const focused = "anthropic";

// Context windows and $ per million tokens in / out, from models.dev (December 2026).
const models = [
  { name: "openai/gpt-6-luna", context: "1.05M", price: "$0.1 / $0.5" },
  { name: "anthropic/claude-sonnet-5-5", context: "1M", price: "$2 / $10" },
  { name: "anthropic/claude-haiku-5-5", context: "1M", price: "$0.1 / $0.5" },
  { name: "deepseek/deepseek-flash", context: "1.05M", price: "$0.15 / $0.6" },
];
const selected = 1;

const tile = "flex size-16 shrink-0 items-center justify-center rounded-2xl border border-border sm:size-[72px]";
const cols =
  "grid grid-cols-[2ch_minmax(0,1fr)_12ch] items-center gap-x-3 px-5 sm:grid-cols-[2ch_minmax(0,1fr)_5ch_12ch] sm:gap-x-4";

export function ModelsVisual() {
  return (
    <Visual
      fade={false}
      label="The OpenAI, Anthropic and DeepSeek logos, with Anthropic in focus and a faint tile saying more are coming, next to the model picker listing four models with their context window and price per million tokens in and out."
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
                    className={cn("size-8", !active && "opacity-30")}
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
          <p className="border-b border-border px-5 py-3.5">
            <span className="font-bold text-foreground">Pick a model</span>
            <span className="hidden text-faint sm:inline">
              {"  "}type to filter · ↑↓ move · enter select · esc cancel
            </span>
          </p>
          <p className="flex items-center gap-[1ch] px-5 pt-4 pb-3">
            <span className="font-bold text-foreground">❯</span>
            <span className="h-[1.15em] w-[0.6em] bg-foreground" />
          </p>
          <ul className="pb-3">
            {models.map((model, i) => (
              <li key={model.name} className={cn(cols, "py-1.5", i === selected && "bg-raised")}>
                <span className="text-foreground">{i === selected ? "❯" : ""}</span>
                <span className={cn("truncate", i === selected ? "text-foreground" : "text-mute")}>
                  {model.name}
                  {i === selected && <span className="ml-[2ch] hidden text-faint sm:inline">current</span>}
                </span>
                <span className="hidden text-right text-mute sm:block">{model.context}</span>
                <span className="text-mute">{model.price}</span>
              </li>
            ))}
          </ul>
          <p className="border-t border-border px-5 py-3.5 text-faint">
            2 of 4 · context window · $ per M tokens in / out
          </p>
        </div>
      </div>
    </Visual>
  );
}
