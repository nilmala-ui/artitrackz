import Link from "next/link";
import { ArrowUpRight, TrendingDown, TrendingUp } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SkinImage } from "@/components/skin/skin-image";
import { formatCurrency, formatPercent } from "@/lib/utils";
import type { Skin } from "@/types/skin";

export function SkinCard({
  skin,
  compact = false,
  priority = false
}: {
  skin: Skin;
  compact?: boolean;
  priority?: boolean;
}) {
  const change = skin.market?.change7d;
  const isPositive = typeof change === "number" ? change >= 0 : true;

  return (
    <Link href={`/skin/${skin.slug}`} className="group block outline-none">
      <Card className="premium-card h-full overflow-hidden rounded-xl">
        <div className="relative bg-[radial-gradient(circle_at_50%_0%,rgb(246_189_43_/_0.12),transparent_50%),#0c0b0a] p-4">
          <div className="absolute right-3 top-3 z-20 rounded-md border border-white/10 bg-black/40 p-2 text-muted-foreground opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </div>
          <SkinImage 
            src={skin.image} 
            alt={skin.name} 
            priority={priority} 
            className="transition-transform duration-500 group-hover:scale-110"
          />
        </div>
        <div className="space-y-4 p-5">
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary" className="bg-white/5 border-white/10 text-[10px] uppercase font-bold tracking-wider">
              {skin.rarity}
            </Badge>
            {skin.market?.valueTier ? (
              <Badge className="bg-primary/10 text-primary border-primary/20 text-[10px] uppercase font-bold tracking-wider">
                {skin.market.valueTier}
              </Badge>
            ) : null}
          </div>
          
          <div>
            <h3 className="line-clamp-1 font-display text-base font-bold text-foreground">
              {skin.name}
            </h3>
            <p className="mt-1 text-xs font-semibold text-muted-foreground/80">{skin.weapon}</p>
          </div>
          
          <div className="flex items-end justify-between gap-3 pt-2">
            <div className="space-y-1">
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">Floor</p>
              <p className="font-display text-xl font-bold text-foreground">
                {formatCurrency(skin.market?.floorPrice, skin.market?.floorPrice && skin.market.floorPrice < 100 ? 2 : 0)}
              </p>
            </div>
            
            {typeof change === "number" ? (
              <div
                className={
                  isPositive
                    ? "inline-flex items-center gap-1 rounded-md border border-emerald-500/20 bg-emerald-500/10 px-2 py-1 text-[11px] font-black text-emerald-400"
                    : "inline-flex items-center gap-1 rounded-md border border-accent/20 bg-accent/10 px-2 py-1 text-[11px] font-black text-accent"
                }
              >
                {isPositive ? (
                  <TrendingUp className="size-3" aria-hidden="true" />
                ) : (
                  <TrendingDown className="size-3" aria-hidden="true" />
                )}
                {formatPercent(change)}
              </div>
            ) : compact ? null : (
              <span className="rounded-md border border-white/5 bg-white/[0.02] px-2 py-1 text-[10px] font-bold text-muted-foreground/70 uppercase">
                Pending
              </span>
            )}
          </div>
        </div>
      </Card>
    </Link>
  );
}
