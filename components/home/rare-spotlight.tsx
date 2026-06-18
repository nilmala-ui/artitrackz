import Link from "next/link";
import { ArrowRight, Gem, Shield, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SkinImage } from "@/components/skin/skin-image";
import { SectionHeading } from "@/components/home/section-heading";
import { MotionReveal } from "@/components/ui/motion-reveal";
import { formatCurrency, formatPercent } from "@/lib/utils";
import type { Skin } from "@/types/skin";

export function RareSpotlight({ skin }: { skin?: Skin }) {
  if (!skin) return null;

  const stats = [
    { label: "Reference floor", value: formatCurrency(skin.market?.floorPrice), icon: Gem },
    { label: "30d movement", value: formatPercent(skin.market?.change30d), icon: Sparkles },
    { label: "Liquidity", value: skin.market?.liquidity ?? "Pending", icon: Shield }
  ];

  return (
    <MotionReveal>
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Rare skin spotlight"
          title="Collector-grade context"
          description="Premium skins need more than a price tag. Spotlight pages surface rarity, liquidity, demand, and inspect data together."
        />
        <Card className="overflow-hidden border-primary/25 bg-[linear-gradient(135deg,rgb(246_189_43_/_0.1),rgb(15_15_15)_28%,rgb(8_8_8)_100%)]">
          <div className="grid gap-6 p-5 lg:grid-cols-[1fr_0.9fr] lg:p-8">
            <div className="group rounded-lg bg-[radial-gradient(circle_at_50%_18%,rgb(246_189_43_/_0.18),transparent_45%),#090909] p-8">
              <SkinImage src={skin.image} alt={skin.name} />
            </div>
            <div className="flex flex-col justify-center">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">{skin.rarity}</p>
              <h3 className="mt-3 font-display text-4xl font-black md:text-5xl">{skin.name}</h3>
              <p className="mt-5 text-sm leading-6 text-muted-foreground md:text-base">
                {skin.description}
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {stats.map(stat => (
                  <div key={stat.label} className="rounded-lg border border-white/10 bg-black/25 p-4">
                    <stat.icon className="mb-3 size-5 text-primary" aria-hidden="true" />
                    <p className="font-display text-xl font-bold">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
              <Button asChild size="lg" className="mt-6 w-full sm:w-fit">
                <Link href={`/skin/${skin.slug}`}>
                  Analyze this skin
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </Card>
      </section>
    </MotionReveal>
  );
}
