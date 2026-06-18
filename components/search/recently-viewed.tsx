"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { History } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";

export const RECENTLY_VIEWED_KEY = "artitrackz:recently-viewed";

export type ViewedSkin = {
  name: string;
  slug: string;
  image?: string;
  price?: number;
  rarity?: string;
};

function readViewed(): ViewedSkin[] {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(RECENTLY_VIEWED_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.slice(0, 8) : [];
  } catch {
    return [];
  }
}

export function RecentlyViewedRail({ fallback }: { fallback: ViewedSkin[] }) {
  const [items, setItems] = useState<ViewedSkin[]>(fallback.slice(0, 6));

  useEffect(() => {
    const viewed = readViewed();
    if (viewed.length > 0) {
      setItems(viewed);
    }
  }, []);

  return (
    <Card className="overflow-hidden border-primary/20 bg-[#101010]/80">
      <div className="flex items-center justify-between border-b border-border p-5">
        <div>
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-primary">
            <History className="size-4" aria-hidden="true" />
            Recently viewed
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold">Pick up where you left off</h2>
        </div>
        <Badge variant="secondary">Local</Badge>
      </div>
      <div className="grid gap-2 p-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(item => (
          <Link
            key={item.slug}
            href={`/skin/${item.slug}`}
            className="flex items-center gap-3 rounded-md p-3 transition-colors hover:bg-white/5"
          >
            <div className="relative size-16 shrink-0 overflow-hidden rounded-md bg-black/35">
              {item.image ? (
                <Image src={item.image} alt="" fill sizes="64px" className="object-contain p-1" />
              ) : null}
            </div>
            <div className="min-w-0">
              <p className="truncate font-semibold text-foreground">{item.name}</p>
              <p className="text-sm text-muted-foreground">
                {formatCurrency(item.price, item.price && item.price < 100 ? 2 : 0)}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </Card>
  );
}
