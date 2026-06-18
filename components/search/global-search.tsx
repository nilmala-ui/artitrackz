"use client";

import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Fuse from "fuse.js";
import { ArrowRight, Clock3, Loader2, Search, Sparkles, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn, formatCurrency } from "@/lib/utils";
import type { SearchSkin } from "@/types/skin";

const RECENT_SEARCHES_KEY = "artitrackz:recent-searches";

type StoredSearch = Pick<SearchSkin, "name" | "slug" | "image" | "weapon" | "rarity">;

function readRecentSearches(): StoredSearch[] {
  if (typeof window === "undefined") return [];

  try {
    const parsed = JSON.parse(window.localStorage.getItem(RECENT_SEARCHES_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.slice(0, 6) : [];
  } catch {
    return [];
  }
}

function writeRecentSearch(item: SearchSkin) {
  if (typeof window === "undefined") return;

  const next = [
    {
      name: item.name,
      slug: item.slug,
      image: item.image,
      weapon: item.weapon,
      rarity: item.rarity,
      category: item.category
    },
    ...readRecentSearches().filter(search => search.slug !== item.slug)
  ].slice(0, 6);

  window.localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(next));
}

// Runtime check that distinguishes a full SearchSkin (which has an `id`)
// from a slimmed-down StoredSearch pulled back out of localStorage.
function isSearchSkin(item: SearchSkin | StoredSearch): item is SearchSkin {
  return typeof (item as SearchSkin).id === "string";
}

export function GlobalSearch({
  items,
  variant = "hero",
  placeholder = "Search any CS2 skin, knife, glove, or collection..."
}: {
  items: SearchSkin[];
  variant?: "hero" | "compact";
  placeholder?: string;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [recent, setRecent] = useState<StoredSearch[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isPending, startTransition] = useTransition();
  const containerRef = useRef<HTMLDivElement>(null);

  const fuse = useMemo(
    () =>
      new Fuse(items, {
        keys: [
          { name: "name", weight: 0.6 },
          { name: "weapon", weight: 0.2 },
          { name: "rarity", weight: 0.1 },
          { name: "category", weight: 0.1 }
        ],
        threshold: 0.34,
        ignoreLocation: true,
        minMatchCharLength: 2
      }),
    [items]
  );

  const results = useMemo(() => {
    const trimmed = query.trim();

    if (trimmed.length < 2) {
      // Discovery starters: a representative spread across the whole catalog,
      // NOT just the small subset that has a curated price. We prefer variety
      // (one item per weapon where possible) so the empty-state search box
      // actually reflects the breadth of what's indexed.
      const seenWeapons = new Set<string>();
      const variety: SearchSkin[] = [];
      for (const item of items) {
        const key = item.weapon.toLowerCase();
        if (seenWeapons.has(key)) continue;
        seenWeapons.add(key);
        variety.push(item);
        if (variety.length >= 8) break;
      }
      return variety;
    }

    // For real queries, fuzzy match across the full catalog — do not filter
    // out unpriced skins. A skin without a price is still a valid result.
    return fuse.search(trimmed).slice(0, 8).map(result => result.item);
  }, [fuse, items, query]);

  useEffect(() => {
    setHydrated(true);
    setRecent(readRecentSearches());
  }, []);

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  function goToSkin(item?: SearchSkin | StoredSearch) {
    const selected = item ?? results[activeIndex];
    if (!selected) return;

    if (isSearchSkin(selected)) {
      writeRecentSearch(selected);
      setRecent(readRecentSearches());
    }

    setOpen(false);
    startTransition(() => router.push(`/skin/${selected.slug}`));
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex(index => Math.min(index + 1, results.length - 1));
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex(index => Math.max(index - 1, 0));
    }

    if (event.key === "Enter") {
      event.preventDefault();
      goToSkin();
    }

    if (event.key === "Escape") {
      setOpen(false);
    }
  }

  const isHero = variant === "hero";

  return (
    <div ref={containerRef} className="relative w-full">
      <div
        className={cn(
          "flex w-full items-center gap-2 rounded-xl border bg-[#0c0b0a]/60 p-2 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] backdrop-blur-xl transition-all duration-300",
          isHero ? "border-primary/20 ring-1 ring-primary/5 focus-within:border-primary/50 focus-within:ring-primary/20" : "border-white/5 focus-within:border-white/10"
        )}
      >
        <Search className="ml-3 size-5 shrink-0 text-primary/70" aria-hidden="true" />
        <Input
          value={query}
          onChange={event => {
            setQuery(event.target.value);
            setOpen(true);
            setActiveIndex(0);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          role="combobox"
          aria-expanded={open}
          aria-controls="global-search-results"
          aria-autocomplete="list"
          placeholder={placeholder}
          className={cn(
            "h-12 border-0 bg-transparent px-1 shadow-none focus-visible:ring-0 placeholder:text-muted-foreground/50",
            isHero ? "text-base md:text-lg font-medium" : "text-sm"
          )}
        />
        {query ? (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="hover:bg-white/5 rounded-lg"
            aria-label="Clear search"
            onClick={() => {
              setQuery("");
              setActiveIndex(0);
              setOpen(true);
            }}
          >
            <X className="size-4" aria-hidden="true" />
          </Button>
        ) : null}
        <Button
          type="button"
          size={isHero ? "lg" : "default"}
          className="rounded-lg px-6 font-bold shadow-lg shadow-primary/20"
          onClick={() => goToSkin()}
          disabled={isPending || results.length === 0}
        >
          {isPending ? <Loader2 className="animate-spin size-4" aria-hidden="true" /> : <ArrowRight className="size-4" aria-hidden="true" />}
          <span className="hidden sm:inline ml-2">Search</span>
        </Button>
      </div>

      {open ? (
        <div
          id="global-search-results"
          role="listbox"
          className="absolute left-0 right-0 top-[calc(100%+0.75rem)] z-40 overflow-hidden rounded-2xl border border-white/10 bg-[#0c0b0a]/95 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.6)] backdrop-blur-2xl animate-in fade-in zoom-in-95 duration-200"
        >
          <div className="border-b border-white/5 px-5 py-4 bg-white/[0.02]">
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.25em] text-primary/80">
              <Sparkles className="size-3.5" aria-hidden="true" />
              {query.trim().length >= 2 ? "Skin Intelligence Matches" : "Quick Discovery"}
            </div>
          </div>

          <div className="max-h-[480px] overflow-y-auto p-2 custom-scrollbar">
            {results.length > 0 ? (
              results.map((item, index) => (
                <button
                  key={item.slug}
                  type="button"
                  role="option"
                  aria-selected={activeIndex === index}
                  className={cn(
                    "flex w-full items-center gap-4 rounded-xl p-3 text-left transition-all duration-200",
                    activeIndex === index 
                      ? "bg-primary/10 ring-1 ring-inset ring-primary/20 shadow-inner" 
                      : "hover:bg-white/5"
                  )}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => goToSkin(item)}
                >
                  <div className="relative size-12 shrink-0 overflow-hidden rounded-xl bg-white/5 border border-white/5 sm:size-16">
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 48px, 64px"
                        className="object-contain p-2 drop-shadow-lg"
                      />
                    ) : null}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className={cn(
                      "truncate font-display text-sm font-bold transition-colors sm:text-base",
                      activeIndex === index ? "text-primary" : "text-foreground"
                    )}>
                      {item.name}
                    </p>
                    <p className="truncate text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/60 sm:text-xs">
                      {item.weapon} <span className="mx-1 opacity-30">|</span> {item.rarity}
                    </p>
                  </div>
                  <div className="text-right pr-2">
                    {typeof item.price === "number" ? (
                      <>
                        <p className="font-display text-sm font-black text-foreground sm:text-base">
                          {formatCurrency(item.price, item.price < 100 ? 2 : 0)}
                        </p>
                        <p className={cn(
                          "text-[9px] font-black uppercase tracking-tighter sm:text-[10px]",
                          (item.change7d ?? 0) >= 0 ? "text-emerald-400" : "text-accent"
                        )}>
                          {(item.change7d ?? 0) >= 0 ? "▲" : "▼"} {Math.abs(item.change7d ?? 0).toFixed(1)}%
                        </p>
                      </>
                    ) : (
                      <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground/40 sm:text-[10px]">Pending</p>
                    )}
                  </div>
                </button>
              ))
            ) : (
              <div className="p-12 text-center">
                <p className="text-sm font-medium text-muted-foreground">No skins found for "<span className="text-foreground">{query}</span>"</p>
                <p className="mt-1 text-xs text-muted-foreground/60">Try searching for weapons, collections, or finish names.</p>
              </div>
            )}
          </div>

          {recent.length > 0 ? (
            <div className="border-t border-white/5 p-4 bg-white/[0.01]">
              <div className="mb-3 flex items-center gap-2 px-1 text-[10px] font-black uppercase tracking-[0.25em] text-muted-foreground/60">
                <Clock3 className="size-3.5" aria-hidden="true" />
                History
              </div>
              <div className="flex flex-wrap gap-2">
                {recent.map(item => (
                  <button
                    key={item.slug}
                    type="button"
                    className="rounded-lg border border-white/5 bg-white/5 px-3 py-1.5 text-xs font-bold text-muted-foreground transition-all hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
                    onClick={() => goToSkin(item)}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
