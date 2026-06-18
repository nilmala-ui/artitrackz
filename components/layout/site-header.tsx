"use client";

import { useState } from "react";
import Link from "next/link";
import { BarChart3, Bell, Heart, Menu, ShieldCheck, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { GlobalSearch } from "@/components/search/global-search";
import { cn } from "@/lib/utils";
import type { SearchSkin } from "@/types/skin";

const navItems = [
  { href: "#trending", label: "Trending" },
  { href: "#collections", label: "Collections" },
  { href: "#categories", label: "Weapons" },
  { href: "#market", label: "Market" }
];

export function SiteHeader({ searchIndex }: { searchIndex: SearchSkin[] }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-[#040404]/60 backdrop-blur-xl">
      <div className="mx-auto flex min-h-16 w-full max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2.5 outline-none group">
          <div className="flex size-10 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 shadow-[0_0_20px_rgba(246,189,43,0.15)] transition-transform group-hover:scale-105">
            <ShieldCheck className="size-6 text-primary" aria-hidden="true" />
          </div>
          <div className="leading-none tracking-tight text-foreground">
            <span className="font-display text-xl font-black sm:text-2xl">Arti</span>
            <span className="gold-text font-display text-xl font-black sm:text-2xl">Trackz</span>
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

        <Button 
          variant="secondary" 
          size="icon" 
          className="ml-auto rounded-lg lg:hidden" 
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </Button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="border-t border-white/5 bg-[#040404]/95 p-4 animate-in slide-in-from-top-2 duration-200 lg:hidden shadow-2xl">
          <div className="mb-4 xl:hidden">
            <GlobalSearch
              items={searchIndex}
              variant="compact"
              placeholder="Search skins..."
            />
          </div>
          <nav className="flex flex-col gap-1">
            {navItems.map(item => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center rounded-lg px-4 py-3 text-sm font-bold text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:hidden">
            <Button variant="outline" className="w-full rounded-xl border-white/10 font-bold bg-white/5">Watchlist</Button>
            <Button variant="outline" className="w-full rounded-xl border-white/10 font-bold bg-white/5">Favorites</Button>
          </div>
        </div>
      )}
    </header>
  );
}
