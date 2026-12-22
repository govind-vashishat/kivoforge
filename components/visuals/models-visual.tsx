import { Plus } from "lucide-react";
import { Visual } from "@/components/visuals/primitives";
import { cn } from "@/lib/utils";

const providers = [
  { id: "openai", name: "OpenAI", tilt: "-rotate-6" },
  { id: "anthropic", name: "Anthropic", tilt: "rotate-3" },
  { id: "deepseek", name: "DeepSeek", tilt: "-rotate-2" },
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
const tile = "flex shrink-0 items-center justify-center rounded-[20px] border border-border bg-surface";
const cols =
  "grid grid-cols-[minmax(0,1fr)_6ch_7ch] items-center gap-x-4 px-5 sm:grid-cols-[minmax(0,1fr)_7ch_7ch_8ch] sm:gap-x-6";

export function ModelsVisual() {
  return (
    <Visual
      fade={false}
      label="A dotted panel with tilted tiles showing the OpenAI, Anthropic and DeepSeek logos and a faint tile saying more are coming, next to the /model picker card, listing four models with their context window and input and output price per million tokens."
      className="dot-grid relative rounded-[24px] border border-border bg-background p-4 sm:p-8 lg:h-[440px] lg:p-0"
    >
      <div className="flex flex-col gap-4 sm:gap-6 lg:block">
        <ul className="flex items-center pl-1 lg:absolute lg:bottom-14 lg:left-[6%] lg:z-20">
          {providers.map((provider) => (
            <li
              key={provider.id}
              className={cn(tile, "-mr-2.5 size-16 sm:size-[76px]", provider.tilt)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- small static logo */}
              <img
                src={`/providers/${provider.id}.png`}
                alt={provider.name}
                width={36}
                height={36}
                className="size-8 sm:size-9"
              />
            </li>
          ))}
          <li
            className={cn(
              tile,
              "ml-1 h-16 rotate-2 gap-1.5 border-dashed px-4 text-sm text-faint sm:h-[76px] sm:px-5",
            )}
          >
            <Plus className="size-4" />
            More coming
          </li>
        </ul>

        <div
          className={cn(
            card,
            "overflow-hidden font-mono text-xs leading-6 sm:text-[13px] lg:absolute lg:top-12 lg:right-[5%] lg:z-10 lg:w-[55%]",
          )}
        >
          <p className="flex items-center gap-[1ch] border-b border-border px-5 py-3">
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
