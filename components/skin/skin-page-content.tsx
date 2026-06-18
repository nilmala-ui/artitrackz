"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  BadgeDollarSign,
  BarChart3,
  Boxes,
  ExternalLink,
  Gem,
  Layers3,
  PackageOpen,
  Percent,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Waves
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { SkinImage } from "@/components/skin/skin-image";
import { SkinCard } from "@/components/skin/skin-card";
import { PriceChart } from "@/components/skin/price-chart";
import { InspectCommand } from "@/components/skin/inspect-command";
import { MarketStat } from "@/components/skin/market-stat";
import { TrackViewedSkin } from "@/components/search/track-viewed-skin";
import { buildInspectCommand } from "@/lib/data/inspect";
import { getRelatedSkins } from "@/lib/data/homepage";
import { formatCompactNumber, formatCurrency, formatPercent } from "@/lib/utils";

export function SkinPageContent({ 
  skin, 
  skins 
}: { 
  skin: any; 
  skins: any[] 
}) {
  const market = skin.market;
  const related = getRelatedSkins(skin, skins);
  const command = buildInspectCommand(skin);
  const chartData = market?.priceHistory ?? [];
  const videoHref = `https://www.youtube.com/results?search_query=${encodeURIComponent(`${skin.name} CS2 skin showcase`)}`;
  const hasPositiveMove = (market?.change30d ?? 0) >= 0;

  return (
    <main className="min-h-screen">
      <TrackViewedSkin
        skin={{
          name: skin.name,
          slug: skin.slug,
          image: skin.image,
          price: skin.market?.floorPrice,
          rarity: skin.rarity
        }}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/5 py-12 lg:py-20">
        <div className="absolute inset-0 z-[-1] bg-[radial-gradient(ellipse_at_50%_-20%,rgba(246_189_43,0.1),transparent_70%)]" />
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Button asChild variant="ghost" className="mb-10 hover:bg-white/5 rounded-full pl-2">
              <Link href="/">
                <div className="flex size-8 items-center justify-center rounded-full bg-white/5 mr-2">
                  <ArrowLeft className="size-4" aria-hidden="true" />
                </div>
                Back to discovery
              </Link>
            </Button>
          </motion.div>

          <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="group relative rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_50%_0%,rgba(246_189_43,0.08),transparent_50%),#0c0b0a] p-8 md:p-16 shadow-2xl"
            >
              <div className="absolute inset-0 z-0 bg-[url('/grain.png')] opacity-20" />
              <SkinImage 
                src={skin.image} 
                alt={skin.name} 
                priority 
                className="relative z-10 transition-transform duration-700 group-hover:scale-105"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="flex flex-wrap gap-2 mb-6">
                <Badge variant="secondary" className="bg-white/5 border-white/10 text-[10px] uppercase font-bold tracking-wider">{skin.rarity}</Badge>
                <Badge variant="ghost" className="bg-white/5 border-white/10 text-[10px] uppercase font-bold tracking-wider">{skin.category}</Badge>
                {market?.valueTier ? (
                  <Badge className="bg-primary/10 text-primary border-primary/20 text-[10px] uppercase font-bold tracking-wider">
                    {market.valueTier}
                  </Badge>
                ) : null}
              </div>
              
              <h1 className="font-display text-4xl font-black leading-[0.9] tracking-tight text-foreground sm:text-5xl md:text-8xl">
                {skin.name}
              </h1>
              
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:mt-8 md:text-xl">
                {skin.description}
              </p>

              <div className="mt-10 grid gap-4 grid-cols-2 sm:grid-cols-3">
                <MarketStat
                  label={market?.source === "Skinport Live" ? "Market Floor" : "Reference floor"}
                  value={formatCurrency(market?.floorPrice, market?.floorPrice && market.floorPrice < 100 ? 2 : 0)}
                  icon={BadgeDollarSign}
                />
                <MarketStat
                  label="30d movement"
                  value={formatPercent(market?.change30d)}
                  icon={TrendingUp}
                  tone={(market?.change30d ?? 0) >= 0 ? "positive" : "negative"}
                />
                <MarketStat
                  label="Liquidity"
                  value={market?.liquidity ?? "High"}
                  icon={Waves}
                />
              </div>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Button asChild size="lg" className="h-14 px-8 font-bold shadow-xl shadow-primary/20">
                  <a href={videoHref} target="_blank" rel="noreferrer">
                    <PlayCircle className="mr-2 size-5" aria-hidden="true" />
                    Watch Showcase
                  </a>
                </Button>
                <Button asChild size="lg" variant="secondary" className="h-14 px-8 font-bold">
                  <a
                    href={`https://steamcommunity.com/market/search?q=${encodeURIComponent(skin.name)}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <ExternalLink className="mr-2 size-5" aria-hidden="true" />
                    Steam Market
                  </a>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Analytics & Facts Section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="premium-card h-full rounded-2xl p-5 sm:p-8">
              <div className="mb-8 flex items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/80">
                    Market Analytics
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-black tracking-tight sm:text-4xl">Price Index</h2>
                </div>
                <Badge variant={market ? "ghost" : "danger"} className="h-8">
                  {market ? "Reference Data" : "Data Missing"}
                </Badge>
              </div>
              <PriceChart data={chartData} />
              {market?.notes ? (
                <div className="mt-8 rounded-xl border border-white/5 bg-white/[0.02] p-4 text-sm leading-relaxed text-muted-foreground/70">
                  <span className="font-bold text-muted-foreground/90 uppercase text-[10px] tracking-widest block mb-1">Editor's Note</span>
                  {market.notes}
                </div>
              ) : null}
            </Card>
          </motion.div>

          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card className="premium-card rounded-2xl p-5 sm:p-8">
                <p className="text-[10px] font-black uppercase tracking-[0.25em] text-primary/80 mb-6 font-display">Technical Specs</p>
                <div className="grid gap-6 grid-cols-1 sm:grid-cols-2">
                  <Fact label="Weapon" value={skin.weapon} icon={ShieldCheck} />
                  <Fact label="Pattern" value={skin.pattern ?? "Default"} icon={Sparkles} />
                  <Fact label="Paint index" value={skin.paintIndex ?? "Unavailable"} icon={Layers3} />
                  <Fact
                    label="Float range"
                    value={
                      processFloats(skin.minFloat, skin.maxFloat)
                    }
                    icon={Percent}
                  />
                  <Fact label="StatTrak" value={skin.stattrak ? "Supported" : "N/A"} icon={BarChart3} />
                  <Fact label="Souvenir" value={skin.souvenir ? "Supported" : "N/A"} icon={Gem} />
                </div>
              </Card>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <InspectCommand command={command} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sources Section */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="premium-card rounded-2xl p-8 h-full">
              <div className="mb-8 flex items-center gap-4">
                <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
                  <Boxes className="size-5 text-primary" aria-hidden="true" />
                </div>
                <h2 className="font-display text-2xl font-black tracking-tight">Origin Collections</h2>
              </div>
              {skin.collections.length > 0 ? (
                <div className="grid gap-4">
                  {skin.collections.map((collection: any) => (
                    <div
                      key={collection.id ?? collection.name}
                      className="flex items-center gap-5 rounded-xl border border-white/5 bg-white/[0.02] p-4 transition-colors hover:bg-white/[0.04]"
                    >
                      <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-white/5 border border-white/5 group">
                        {collection.image && (
                          <Image src={collection.image} alt="" fill sizes="64px" className="object-contain p-2 transition-transform group-hover:scale-110" />
                        )}
                      </div>
                      <div>
                        <p className="font-display font-bold text-foreground text-lg tracking-tight">{collection.name}</p>
                        <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/50">Primary Release Source</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState icon={Boxes} message="No collection metadata available." />
              )}
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="premium-card rounded-2xl p-8 h-full">
              <div className="mb-8 flex items-center gap-4">
                <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
                  <PackageOpen className="size-5 text-primary" aria-hidden="true" />
                </div>
                <h2 className="font-display text-2xl font-black tracking-tight">Containers & Cases</h2>
              </div>
              {skin.crates.length > 0 ? (
                <div className="grid gap-4">
                  {skin.crates.slice(0, 3).map((crate: any) => (
                    <div
                      key={crate.id ?? crate.name}
                      className="flex items-center gap-5 rounded-xl border border-white/5 bg-white/[0.02] p-4 transition-colors hover:bg-white/[0.04]"
                    >
                      <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-white/5 border border-white/5 group">
                        {crate.image && (
                          <Image src={crate.image} alt="" fill sizes="64px" className="object-contain p-2 transition-transform group-hover:scale-110" />
                        )}
                      </div>
                      <div>
                        <p className="font-display font-bold text-foreground text-lg tracking-tight">{crate.name}</p>
                        <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/50">Drop Source</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState icon={PackageOpen} message="No container metadata available." />
              )}
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Recommendations */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-primary/80 font-display">Intelligence Discovery</p>
          <h2 className="mt-2 font-display text-4xl font-black tracking-tight">You might also like</h2>
        </motion.div>
        
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {related.slice(0, 4).map((relatedSkin, i) => (
            <motion.div
              key={relatedSkin.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <SkinCard skin={relatedSkin} compact />
            </motion.div>
          ))}
        </div>
        
        <Separator className="mt-20 bg-white/5" />
        
        <div className="mt-10 flex flex-col gap-6 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/40 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl leading-relaxed">
            Pricing displayed is an editorial reference curated for collector context. 
            Real-time market values may fluctuate based on float, stickers, and liquidity.
          </p>
          <div className="flex gap-8">
            <p>24H Vol: {formatCompactNumber(market?.volume24h ?? 0)} Items</p>
            <p>Index: ART-IDX-01</p>
          </div>
        </div>
      </section>
    </main>
  );
}

function Fact({
  label,
  value,
  icon: Icon
}: {
  label: string;
  value: string;
  icon: LucideIcon;
}) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 shadow-[0_0_15px_rgba(246,189,43,0.1)]">
        <Icon className="size-5 text-primary" aria-hidden="true" />
      </div>
      <div>
        <p className="text-xs font-black uppercase tracking-widest text-muted-foreground/50">{label}</p>
        <p className="font-display text-base font-bold text-foreground tracking-tight">{value}</p>
      </div>
    </div>
  );
}

function EmptyState({ icon: Icon, message }: { icon: any; message: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-white/5">
        <Icon className="size-6 text-muted-foreground/30" />
      </div>
      <p className="text-xs font-semibold text-muted-foreground/40 uppercase tracking-widest">{message}</p>
    </div>
  );
}

function processFloats(min?: number, max?: number) {
  if (typeof min !== "number" || typeof max !== "number") return "Unavailable";
  return `${min.toFixed(2)} — ${max.toFixed(2)}`;
}
