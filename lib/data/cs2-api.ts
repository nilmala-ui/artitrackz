import { slugifySkinName } from "@/lib/slug";
import { stripHtml } from "@/lib/utils";
import { marketRecords } from "@/lib/data/market-data";
import { fetchLiveMarketData } from "@/lib/data/market-service";
import type { ApiSkin, MarketRecord, SearchSkin, Skin } from "@/types/skin";

export const CS2_SKINS_URL =
  "https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/skins.json";

function mapApiSkin(apiSkin: ApiSkin, liveMarketMap: Map<string, Partial<MarketRecord>>): Skin {
  const slug = slugifySkinName(apiSkin.name);
  const liveData = liveMarketMap.get(slug);

  return {
    id: apiSkin.id,
    name: apiSkin.name,
    slug,
    description:
      stripHtml(apiSkin.description) ||
      "Counter-Strike 2 cosmetic item with market and inspect metadata.",
    image: apiSkin.image,
    weapon: apiSkin.weapon?.name ?? "Unknown weapon",
    weaponId: apiSkin.weapon?.weapon_id,
    category: apiSkin.category?.name ?? "Skin",
    pattern: apiSkin.pattern?.name,
    rarity: apiSkin.rarity?.name ?? "Weapon Skin",
    rarityColor: apiSkin.rarity?.color,
    paintIndex: apiSkin.paint_index,
    minFloat: apiSkin.min_float,
    maxFloat: apiSkin.max_float,
    stattrak: Boolean(apiSkin.stattrak),
    souvenir: Boolean(apiSkin.souvenir),
    collections:
      apiSkin.collections
        ?.filter(collection => collection.name)
        .map(collection => ({
          id: collection.id,
          name: collection.name ?? "Collection",
          image: collection.image
        })) ?? [],
    crates:
      apiSkin.crates
        ?.filter(crate => crate.name)
        .map(crate => ({
          id: crate.id,
          name: crate.name ?? "Case",
          image: crate.image
        })) ?? [],
    market: liveData ? (liveData as MarketRecord) : undefined
  };
}

function fallbackSkins(): Skin[] {
  return marketRecords.map((record, index) => ({
    id: `fallback-${index}`,
    name: record.name,
    slug: slugifySkinName(record.name),
    description:
      "Market reference item. Live metadata will appear when the CS2 API is reachable.",
    weapon: record.name.split("|")[0]?.replace("★", "").trim() || "Weapon",
    category: record.name.includes("Gloves")
      ? "Gloves"
      : record.name.includes("Knife")
        ? "Knives"
        : "Weapon Skin",
    rarity: record.valueTier === "Legendary" ? "Covert" : "Weapon Skin",
    stattrak: false,
    souvenir: false,
    collections: [],
    crates: [],
    market: record
  }));
}

export async function getAllSkins(): Promise<Skin[]> {
  try {
    // Parallelize metadata and market data fetching
    const [response, liveMarketMap] = await Promise.all([
      fetch(CS2_SKINS_URL, { next: { revalidate: 3600 } }),
      fetchLiveMarketData()
    ]);

    if (!response.ok) {
      throw new Error(`CS2 API responded with ${response.status}`);
    }

    const apiSkins = (await response.json()) as ApiSkin[];
    const seen = new Set<string>();

    return apiSkins
      .map(apiSkin => mapApiSkin(apiSkin, liveMarketMap))
      .filter(skin => {
        if (seen.has(skin.slug)) {
          return false;
        }

        seen.add(skin.slug);
        return true;
      });
  } catch (error) {
    console.error("Failed to load CS2 API catalog", error);
    return fallbackSkins();
  }
}

export async function getSkinBySlug(slug: string) {
  const skins = await getAllSkins();
  return skins.find(skin => skin.slug === slug);
}

export async function getSearchIndex(): Promise<SearchSkin[]> {
  const skins = await getAllSkins();

  return skins.map(skin => ({
    id: skin.id,
    name: skin.name,
    slug: skin.slug,
    image: skin.image,
    weapon: skin.weapon,
    category: skin.category,
    rarity: skin.rarity,
    price: skin.market?.floorPrice,
    change7d: skin.market?.change7d
  }));
}
