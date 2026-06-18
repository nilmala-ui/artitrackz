import { slugifySkinName } from "@/lib/slug";
import { marketRecords } from "@/lib/data/market-data";
import type { CollectionSummary, Skin, WeaponCategorySummary } from "@/types/skin";

function byMarketRecord(skins: Skin[]) {
  const bySlug = new Map(skins.map(skin => [skin.slug, skin]));

  return marketRecords
    .map(record => bySlug.get(slugifySkinName(record.name)))
    .filter(Boolean) as Skin[];
}

export function getTrendingSkins(skins: Skin[]) {
  return byMarketRecord(skins)
    .filter(skin => skin.market)
    .sort((a, b) => (b.market?.change7d ?? 0) - (a.market?.change7d ?? 0))
    .slice(0, 8);
}

export function getPopularSkins(skins: Skin[]) {
  return byMarketRecord(skins)
    .filter(skin => skin.market)
    .sort((a, b) => (b.market?.volume24h ?? 0) - (a.market?.volume24h ?? 0))
    .slice(0, 8);
}

export function getHighestValueSkins(skins: Skin[]) {
  return byMarketRecord(skins)
    .filter(skin => skin.market)
    .sort((a, b) => (b.market?.floorPrice ?? 0) - (a.market?.floorPrice ?? 0))
    .slice(0, 6);
}

export function getBudgetPicks(skins: Skin[]) {
  return byMarketRecord(skins)
    .filter(skin => skin.market && skin.market.floorPrice <= 100)
    .sort((a, b) => (b.market?.demandScore ?? 0) - (a.market?.demandScore ?? 0))
    .slice(0, 6);
}

export function getRecommendedSkins(skins: Skin[]) {
  return byMarketRecord(skins)
    .filter(skin => skin.market)
    .sort((a, b) => {
      const aScore =
        (a.market?.demandScore ?? 0) +
        Math.min(a.market?.volume24h ?? 0, 200) / 10 +
        Math.max(a.market?.change30d ?? 0, 0);
      const bScore =
        (b.market?.demandScore ?? 0) +
        Math.min(b.market?.volume24h ?? 0, 200) / 10 +
        Math.max(b.market?.change30d ?? 0, 0);

      return bScore - aScore;
    })
    .slice(0, 8);
}

export function getMarketMovers(skins: Skin[]) {
  return byMarketRecord(skins)
    .filter(skin => skin.market)
    .sort((a, b) => Math.abs(b.market?.change30d ?? 0) - Math.abs(a.market?.change30d ?? 0))
    .slice(0, 6);
}

export function getRareSpotlight(skins: Skin[]) {
  return (
    byMarketRecord(skins).find(skin => skin.name === "M4A4 | Howl") ??
    getHighestValueSkins(skins)[0]
  );
}

export function getFeaturedCollections(skins: Skin[]): CollectionSummary[] {
  const map = new Map<string, CollectionSummary>();

  for (const skin of skins) {
    for (const collection of skin.collections) {
      const id = collection.id ?? slugifySkinName(collection.name);
      const existing = map.get(id);

      if (existing) {
        existing.count += 1;
        if (existing.featuredSkins.length < 4) {
          existing.featuredSkins.push(skin);
        }
        continue;
      }

      map.set(id, {
        id,
        name: collection.name,
        image: collection.image ?? skin.image,
        count: 1,
        slug: slugifySkinName(collection.name),
        featuredSkins: [skin]
      });
    }
  }

  return Array.from(map.values())
    .filter(collection => collection.count >= 6)
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);
}

export function getWeaponCategories(skins: Skin[]): WeaponCategorySummary[] {
  const priority = [
    "Knives",
    "Gloves",
    "AWP",
    "AK-47",
    "M4A1-S",
    "M4A4",
    "Desert Eagle",
    "USP-S",
    "Glock-18",
    "P250"
  ];

  const map = new Map<string, WeaponCategorySummary>();

  for (const skin of skins) {
    const name = skin.category === "Knives" || skin.category === "Gloves" ? skin.category : skin.weapon;
    const id = slugifySkinName(name);
    const existing = map.get(id);

    if (existing) {
      existing.count += 1;
      if (existing.featuredSkins.length < 4) {
        existing.featuredSkins.push(skin);
      }
      if (!existing.image && skin.image) {
        existing.image = skin.image;
      }
      continue;
    }

    map.set(id, {
      id,
      name,
      count: 1,
      image: skin.image,
      featuredSkins: [skin]
    });
  }

  return Array.from(map.values())
    .filter(category => priority.includes(category.name))
    .sort((a, b) => priority.indexOf(a.name) - priority.indexOf(b.name))
    .slice(0, 10);
}

export function getRelatedSkins(skin: Skin, skins: Skin[]) {
  return skins
    .filter(candidate => candidate.slug !== skin.slug)
    .map(candidate => {
      let score = 0;

      if (candidate.weapon === skin.weapon) score += 5;
      if (candidate.category === skin.category) score += 3;
      if (candidate.rarity === skin.rarity) score += 2;
      if (candidate.collections.some(collection => skin.collections.some(match => match.name === collection.name))) {
        score += 4;
      }
      if (candidate.market) score += 1;

      return { candidate, score };
    })
    .filter(result => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map(result => result.candidate);
}
