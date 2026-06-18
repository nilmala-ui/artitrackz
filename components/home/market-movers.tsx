import Link from "next/link";
import { Activity, ArrowUpRight, TrendingDown, TrendingUp } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SkinImage } from "@/components/skin/skin-image";
import { SectionHeading } from "@/components/home/section-heading";
import { MotionReveal } from "@/components/ui/motion-reveal";
import { formatCurrency, formatPercent } from "@/lib/utils";
import type { Skin } from "@/types/skin";

export function MarketMovers({ skins }: { skins: Skin[] }) {
  if (skins.length === 0) return null;

  return (
    <MotionReveal>
      <section id="market" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Market intelligence"
          title="Market movers"
          description="A quick read on skins with the strongest recent movement across the tracked market index."
        />
        <Card className="overflow-hidden bg-[#0f0f0f]/85">
          <div className="grid border-b border-border px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground md:grid-cols-[1.4fr_0.7fr_0.7fr_0.7fr]">
            <span>Skin</span>
            <span className="hidden md:block">Floor</span>
            <span className="hidden md:block">30d</span>
            <span className="hidden md:block">Liquidity</span>
          </div>
          <div className="divide-y divide-border">
            {skins.map(skin => {
              const isPositive = (skin.market?.change30d ?? 0) >= 0;

              return (
                <Link
                  key={skin.slug}
                  href={`/skin/${skin.slug}`}
                  className="grid items-center gap-4 px-5 py-4 transition-colors hover:bg-white/[0.035] md:grid-cols-[1.4fr_0.7fr_0.7fr_0.7fr]"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <div className="w-20 shrink-0">
                      <SkinImage src={skin.image} alt={skin.name} />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-display text-lg font-bold">{skin.name}</p>
                      <p className="truncate text-sm text-muted-foreground">{skin.weapon}</p>
                    </div>
                  </div>
                  <div className="font-display text-xl font-bold">
                    {formatCurrency(skin.market?.floorPrice, skin.market?.floorPrice && skin.market.floorPrice < 100 ? 2 : 0)}
                  </div>
                  <div
                    className={
                      isPositive
                        ? "inline-flex w-fit items-center gap-2 rounded-md border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-sm font-bold text-emerald-300"
                        : "inline-flex w-fit items-center gap-2 rounded-md border border-accent/20 bg-accent/10 px-3 py-1.5 text-sm font-bold text-[#ff9b92]"
                    }
                  >
                    {isPositive ? (
                      <TrendingUp className="size-4" aria-hidden="true" />
                    ) : (
                      <TrendingDown className="size-4" aria-hidden="true" />
                    )}
                    {formatPercent(skin.market?.change30d)}
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <Badge variant="secondary">
                      <Activity className="mr-1 size-3" aria-hidden="true" />
                      {skin.market?.liquidity ?? "Pending"}
                    </Badge>
                    <ArrowUpRight className="size-4 text-muted-foreground" aria-hidden="true" />
                  </div>
                </Link>
              );
            })}
          </div>
        </Card>
      </section>
    </MotionReveal>
  );
}
