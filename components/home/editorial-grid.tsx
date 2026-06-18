import { Bell, Calculator, Database, LineChart, Radar, Swords } from "lucide-react";

import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/home/section-heading";
import { MotionReveal } from "@/components/ui/motion-reveal";

const content = [
  {
    title: "Collector watchlists",
    description: "Save skins, monitor tiers, and prepare alerts as market connectors expand.",
    icon: Radar
  },
  {
    title: "Price alerts",
    description: "Provider-ready architecture for threshold alerts, volatility alerts, and watch events.",
    icon: Bell
  },
  {
    title: "Inventory calculator",
    description: "Portfolio value, rarity distribution, liquidity tiers, and concentration risk foundations.",
    icon: Calculator
  },
  {
    title: "Trade-up calculator",
    description: "Future route for recipe planning, expected value, float bands, and collection outcomes.",
    icon: Swords
  },
  {
    title: "Float database",
    description: "Space reserved for float lookups, rankings, rare patterns, and item provenance.",
    icon: Database
  },
  {
    title: "Market analytics",
    description: "Charts, movement summaries, demand scores, liquidity labels, and source-aware pricing.",
    icon: LineChart
  }
];

export function EditorialGrid() {
  return (
    <MotionReveal>
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Platform foundations"
          title="Built for the next layer of CS2 tools"
          description="The redesign includes product surfaces for favorites, watchlists, alerts, calculators, and float intelligence."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {content.map(item => (
            <Card key={item.title} className="premium-card group p-8 rounded-2xl relative overflow-hidden">
              <div className="mb-6 flex size-12 items-center justify-center rounded-xl bg-primary/5 border border-primary/20 transition-transform group-hover:scale-110">
                <item.icon className="size-6 text-primary" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-black tracking-tight">{item.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground/70 font-medium">{item.description}</p>
            </Card>
          ))}
        </div>
      </section>
    </MotionReveal>
  );
}
