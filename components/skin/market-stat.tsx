import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

export function MarketStat({
  label,
  value,
  icon: Icon,
  tone = "default"
}: {
  label: string;
  value: string;
  icon: LucideIcon;
  tone?: "default" | "positive" | "negative";
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 shadow-sm shadow-black/40">
      <div className={cn(
        "mb-4 flex size-10 items-center justify-center rounded-xl border",
        tone === "positive" 
          ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400" 
          : tone === "negative" 
            ? "border-accent/20 bg-accent/10 text-accent" 
            : "border-primary/20 bg-primary/10 text-primary"
      )}>
        <Icon className="size-5" aria-hidden="true" />
      </div>
      <p className="font-display text-2xl font-black tracking-tight text-foreground">{value}</p>
      <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">{label}</p>
    </div>
  );
}
