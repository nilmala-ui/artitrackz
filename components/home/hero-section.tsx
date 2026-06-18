"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BadgeDollarSign, DatabaseZap, Flame, ShieldCheck } from "lucide-react";

import { cn } from "@/lib/utils";
import { GlobalSearch } from "@/components/search/global-search";
import { SkinImage } from "@/components/skin/skin-image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCompactNumber, formatCurrency, formatPercent } from "@/lib/utils";
import type { SearchSkin, Skin } from "@/types/skin";

export function HeroSection({
  searchIndex,
  spotlight,
  totalSkins,
  pricedSkins
}: {
  searchIndex: SearchSkin[];
  spotlight?: Skin;
  totalSkins: number;
  pricedSkins: number;
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/5">
      {/* Decorative Elements */}
      <div className="absolute inset-0 z-[-1] bg-[radial-gradient(ellipse_at_center,rgba(246,189,43,0.05),transparent_70%)]" />
      <div className="absolute left-1/2 top-0 z-[-1] h-px w-[80vw] -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 backdrop-blur-sm">
            <ShieldCheck className="mr-1.5 size-3.5" aria-hidden="true" />
            Live CS2 metadata powered by ByMykel API
          </Badge>
          
          <h1 className="font-display text-4xl font-black leading-[0.95] tracking-tight text-foreground sm:text-5xl md:text-8xl">
            CS2 skin intelligence <span className="gold-text">built for discovery.</span>
          </h1>
          
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:mt-8 md:text-xl">
            Explore the market by trend, collection, rarity, and movement. 
            ArtiTrackz is the premium discovery platform for collectors who value clarity.
          </p>

          <div className="mt-10 max-w-2xl">
            <GlobalSearch items={searchIndex} />
          </div>

          <div className="mt-12 grid gap-4 grid-cols-2 sm:grid-cols-3">
            {[
              { icon: DatabaseZap, value: totalSkins, label: "Indexed" },
              { icon: BadgeDollarSign, value: pricedSkins, label: "Curated" },
              { icon: Flame, value: "Editorial", label: "Tiers", hideOnMobile: true }
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                className={cn(
                  "rounded-xl border border-white/5 bg-white/[0.02] p-4 backdrop-blur-sm transition-colors hover:border-white/10 sm:p-5",
                  stat.hideOnMobile && "hidden sm:block"
                )}
              >
                <stat.icon className="mb-3 size-4 text-primary sm:mb-3.5 sm:size-5" aria-hidden="true" />
                <p className="font-display text-xl font-bold sm:text-2xl text-foreground">
                  {typeof stat.value === "number" ? formatCompactNumber(stat.value) : stat.value}
                </p>
                <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/60">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {spotlight ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="flex items-center justify-center lg:justify-end"
          >
            <div className="glass-panel group relative w-full max-w-md overflow-hidden rounded-2xl shadow-2xl">
              <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_0%,rgba(246,189,43,0.1),transparent_70%)]" />
              
              <div className="relative z-10 border-b border-white/5 p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-primary/80">
                      Rare spotlight
                    </p>
                    <h2 className="mt-1 font-display text-3xl font-black tracking-tight">{spotlight.name}</h2>
                  </div>
                  <Badge variant="outline" className="border-primary/30 text-primary capitalize">
                    {spotlight.rarity}
                  </Badge>
                </div>
              </div>
              
              <div className="relative z-10 bg-gradient-to-b from-white/[0.02] to-transparent p-10">
                <SkinImage 
                  src={spotlight.image} 
                  alt={spotlight.name} 
                  priority 
                  className="transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              
              <div className="relative z-10 grid gap-4 border-t border-white/5 p-6 sm:grid-cols-3">
                {[
                  { label: "Ref. Floor", value: formatCurrency(spotlight.market?.floorPrice) },
                  { label: "7D Move", value: formatPercent(spotlight.market?.change7d), tone: "positive" },
                  { label: "Liquidity", value: spotlight.market?.liquidity ?? "Pending" }
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/60">{stat.label}</p>
                    <p className={`mt-0.5 font-display text-xl font-bold ${stat.tone === "positive" ? "text-emerald-400" : "text-foreground"}`}>
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
              
              <div className="relative z-10 flex flex-col gap-3 p-6 pt-0 sm:flex-row">
                <Button asChild className="flex-1 shadow-[0_8px_16px_-4px_rgba(246,189,43,0.3)]">
                  <Link href={`/skin/${spotlight.slug}`}>
                    Open skin page
                    <ArrowRight className="ml-2 size-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild variant="secondary" className="flex-1">
                  <Link href="#trending">Explore more</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}
