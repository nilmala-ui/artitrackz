"use client";

import { useState } from "react";
import { Check, Clipboard, Terminal } from "lucide-react";

import { Button } from "@/components/ui/button";

export function InspectCommand({ command }: { command: string | null }) {
  const [copied, setCopied] = useState(false);

  if (!command) {
    return (
      <div className="rounded-lg border border-border bg-black/25 p-5">
        <div className="flex items-center gap-2 text-sm font-bold text-foreground">
          <Terminal className="size-4 text-primary" aria-hidden="true" />
          Inspect command unavailable
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          This item is missing weapon or paint index data from the metadata source.
        </p>
      </div>
    );
  }

  async function copyCommand() {
    await navigator.clipboard.writeText(command ?? "");
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  }

  return (
    <div className="premium-card rounded-2xl p-6">
      <div className="mb-4 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-primary/80">
        <Terminal className="size-4" aria-hidden="true" />
        In-game inspect command
      </div>
      <div className="flex flex-col gap-3">
        <div className="relative group/copy min-w-0 flex-1 overflow-hidden rounded-xl border border-white/5 bg-white/[0.02] p-4">
          <code className="block overflow-x-auto font-mono text-xs leading-relaxed text-emerald-400/90 whitespace-nowrap custom-scrollbar">
            {command}
          </code>
        </div>
        <Button 
          type="button" 
          onClick={copyCommand} 
          className="w-full font-bold shadow-lg shadow-primary/10"
        >
          {copied ? <Check className="mr-2 size-4" aria-hidden="true" /> : <Clipboard className="mr-2 size-4" aria-hidden="true" />}
          {copied ? "Command Copied" : "Copy to Clipboard"}
        </Button>
      </div>
    </div>
  );
}
