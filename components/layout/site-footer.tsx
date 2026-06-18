import Link from "next/link";
import { Calculator, Database, LineChart, Radar, ShieldCheck, Star } from "lucide-react";

const footerGroups = [
  {
    title: "Explore",
    links: ["Trending skins", "Collections", "Weapon categories", "Rare spotlights"]
  },
  {
    title: "Market",
    links: ["Market movers", "Highest value", "Budget picks", "Price index"]
  },
  {
    title: "Tools",
    links: ["Favorites", "Watchlists", "Price alerts", "Inventory calculator"]
  }
];

const roadmap = [
  { icon: Star, label: "Favorites" },
  { icon: Radar, label: "Watchlists" },
  { icon: LineChart, label: "Price alerts" },
  { icon: Calculator, label: "Trade-up calculator" },
  { icon: Database, label: "Float database" }
];

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-white/5 bg-[#040404]/50">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
        <div>
          <Link href="/" className="inline-flex items-center gap-2 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-primary">
            <div className="flex size-9 items-center justify-center rounded-md border border-primary/20 bg-primary/10 shadow-[0_0_15px_rgba(246,189,43,0.1)]">
              <ShieldCheck className="size-5 text-primary" aria-hidden="true" />
            </div>
            <div className="leading-none tracking-tight">
              <span className="font-display text-xl font-black text-foreground">arti</span>
              <span className="gold-text font-display text-xl font-black">Trackz</span>
            </div>
          </Link>
          <p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground">
            CS2 skin intelligence for collectors, traders, and players who want discovery,
            context, and market clarity without spreadsheet fatigue.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {roadmap.map(item => (
              <span
                key={item.label}
                className="inline-flex items-center gap-2 rounded-md border border-border bg-white/[0.03] px-3 py-2 text-xs font-semibold text-muted-foreground"
              >
                <item.icon className="size-3.5 text-primary" aria-hidden="true" />
                {item.label}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          {footerGroups.map(group => (
            <div key={group.title}>
              <h3 className="text-sm font-bold text-foreground">{group.title}</h3>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                {group.links.map(link => (
                  <li key={link}>
                    <Link href="/" className="transition-colors hover:text-primary">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-muted-foreground">
        © 2026 artiTrackz. CS2 assets and item metadata belong to their respective owners.
      </div>
    </footer>
  );
}
