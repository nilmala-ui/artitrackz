import Link from "next/link";
import { BarChart3, Bell, Heart, Menu, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { GlobalSearch } from "@/components/search/global-search";
import type { SearchSkin } from "@/types/skin";

const navItems = [
  { href: "#trending", label: "Trending" },
  { href: "#collections", label: "Collections" },
  { href: "#categories", label: "Weapons" },
  { href: "#market", label: "Market" }
];

export function SiteHeader({ searchIndex }: { searchIndex: SearchSkin[] }) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-[#040404]/60 backdrop-blur-xl">
      <div className="mx-auto flex min-h-16 w-full max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2.5 outline-none group">
          <div className="flex size-10 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 shadow-[0_0_20px_rgba(246,189,43,0.15)] transition-transform group-hover:scale-105">
            <ShieldCheck className="size-6 text-primary" aria-hidden="true" />
          </div>
          <div className="leading-none tracking-tight">
            <span className="font-display text-2xl font-black text-foreground">Arti</span>
            <span className="gold-text font-display text-2xl font-black">Trackz</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto hidden w-full max-w-md xl:block">
          <GlobalSearch
            items={searchIndex}
            variant="compact"
            placeholder="Quick search skins..."
          />
        </div>

        <div className="ml-auto hidden items-center gap-2 sm:flex xl:ml-0">
          <Button variant="secondary" size="icon" aria-label="Favorites">
            <Heart aria-hidden="true" />
          </Button>
          <Button variant="secondary" size="icon" aria-label="Price alerts">
            <Bell aria-hidden="true" />
          </Button>
          <Button variant="outline" className="hidden md:inline-flex">
            <BarChart3 aria-hidden="true" />
            Watchlist
          </Button>
        </div>

        <Button variant="secondary" size="icon" className="sm:hidden" aria-label="Open navigation">
          <Menu aria-hidden="true" />
        </Button>
      </div>
    </header>
  );
}
