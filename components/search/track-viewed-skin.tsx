"use client";

import { useEffect } from "react";

import { RECENTLY_VIEWED_KEY, type ViewedSkin } from "@/components/search/recently-viewed";

export function TrackViewedSkin({ skin }: { skin: ViewedSkin }) {
  useEffect(() => {
    try {
      const parsed = JSON.parse(window.localStorage.getItem(RECENTLY_VIEWED_KEY) ?? "[]");
      const current = Array.isArray(parsed) ? (parsed as ViewedSkin[]) : [];
      const next = [skin, ...current.filter(item => item.slug !== skin.slug)].slice(0, 8);
      window.localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(next));
    } catch {
      window.localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify([skin]));
    }
  }, [skin]);

  return null;
}
