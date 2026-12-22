"use client";

import { useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/** The white Install button: copies the npm install command. */
export function InstallButton({ className }: { className?: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.install);
    } catch {
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  }

  return (
    <>
      <Tooltip>
        <TooltipTrigger
          render={
            <Button
              size="lg"
              onClick={copy}
              aria-label={`Install: copy ${site.install}`}
              className={cn("h-11 rounded-full px-5 text-[15px]", className)}
            />
          }
        >
          {copied ? <Check /> : <Copy />}
          {copied ? "Copied" : "Install"}
        </TooltipTrigger>
        <TooltipContent className="font-mono">{site.install}</TooltipContent>
      </Tooltip>
      <span className="sr-only" aria-live="polite">
        {copied ? "Install command copied" : ""}
      </span>
    </>
  );
}
