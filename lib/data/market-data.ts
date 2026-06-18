import { slugifySkinName } from "@/lib/slug";
import type { MarketRecord } from "@/types/skin";

/**
 * IMPORTANT — read this before editing.
 *
 * This file is a HAND-CURATED editorial reference set, NOT a live market feed.
 * Prices, history points, volumes, and liquidity tiers below were entered manually
 * by the artiTrackz team to illustrate the product and to give a small number of
 * well-known skins a price/market context. They are approximations for demo and
 * UX purposes and will drift from reality over time.
 *
 * The vast majority of the ~3,000 skins in the catalog have NO curated price and
 * are intentionally shown without one — never invent a price for them. When a
 * real pricing provider (Steam Community Market, SkinPort, CSFloat, PriceEmpire)
 * is wired up, this file should be replaced by data from that source, not extended.
 *
 * The `source` field on every record is surfaced to users in the UI, so it must
 * stay honest and human-readable.
 */
const SOURCE_LABEL = "Editorial reference (curated, not live)";

const history = (points: number[]): MarketRecord["priceHistory"] => {
  const labels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  return labels.map((label, index) => ({
    label,
    price: points[index] ?? points[points.length - 1]
  }));
};

export const marketRecords: MarketRecord[] = [
  {
    name: "AWP | Dragon Lore",
    marketHashName: "AWP | Dragon Lore (Factory New)",
    floorPrice: 12500,
    priceHistory: history([11200, 11500, 11900, 12100, 12300, 12500]),
    change24h: 0.8,
    change7d: 4.2,
    change30d: 11.6,
    volume24h: 2,
    liquidity: "Collector",
    demandScore: 98,
    valueTier: "Legendary",
    source: SOURCE_LABEL,
    updatedAt: "2026-06-17",
    notes: "Hand-curated reference figure for demo purposes. Real Dragon Lore prices vary widely by float, sticker, and listing; treat this as illustrative only."
  },
  {
    name: "M4A4 | Howl",
    marketHashName: "M4A4 | Howl (Factory New)",
    floorPrice: 5200,
    priceHistory: history([4900, 5100, 4950, 5050, 5150, 5200]),
    change24h: 0.4,
    change7d: 2.7,
    change30d: 6.1,
    volume24h: 3,
    liquidity: "Collector",
    demandScore: 96,
    valueTier: "Legendary",
    source: SOURCE_LABEL,
    updatedAt: "2026-06-17",
    notes: "Contraband-tier reference figure. As a curated estimate, this number will not track the live market."
  },
  {
    name: "AK-47 | Case Hardened",
    marketHashName: "AK-47 | Case Hardened (Field-Tested)",
    floorPrice: 250,
    priceHistory: history([210, 225, 220, 240, 235, 250]),
    change24h: 1.4,
    change7d: 6.5,
    change30d: 12.2,
    volume24h: 49,
    liquidity: "High",
    demandScore: 91,
    valueTier: "Premium",
    source: SOURCE_LABEL,
    updatedAt: "2026-06-17"
  },
  {
    name: "★ Butterfly Knife | Fade",
    marketHashName: "★ Butterfly Knife | Fade (Factory New)",
    floorPrice: 3100,
    priceHistory: history([2850, 2900, 3050, 2980, 3020, 3100]),
    change24h: 0.6,
    change7d: 3.9,
    change30d: 8.8,
    volume24h: 7,
    liquidity: "Low",
    demandScore: 95,
    valueTier: "Legendary",
    source: SOURCE_LABEL,
    updatedAt: "2026-06-17"
  },
  {
    name: "★ Sport Gloves | Pandora's Box",
    marketHashName: "★ Sport Gloves | Pandora's Box (Field-Tested)",
    floorPrice: 6500,
    priceHistory: history([6100, 6300, 6250, 6400, 6350, 6500]),
    change24h: 0.7,
    change7d: 4.8,
    change30d: 9.4,
    volume24h: 2,
    liquidity: "Collector",
    demandScore: 97,
    valueTier: "Legendary",
    source: SOURCE_LABEL,
    updatedAt: "2026-06-17"
  },
  {
    name: "Desert Eagle | Printstream",
    marketHashName: "Desert Eagle | Printstream (Field-Tested)",
    floorPrice: 75,
    priceHistory: history([68, 70, 74, 71, 73, 75]),
    change24h: 0.9,
    change7d: 3.2,
    change30d: 7.4,
    volume24h: 118,
    liquidity: "Very High",
    demandScore: 86,
    valueTier: "Core",
    source: SOURCE_LABEL,
    updatedAt: "2026-06-17"
  },
  {
    name: "M4A1-S | Printstream",
    marketHashName: "M4A1-S | Printstream (Field-Tested)",
    floorPrice: 160,
    priceHistory: history([142, 150, 148, 155, 152, 160]),
    change24h: 1.1,
    change7d: 5.0,
    change30d: 10.8,
    volume24h: 96,
    liquidity: "Very High",
    demandScore: 89,
    valueTier: "Premium",
    source: SOURCE_LABEL,
    updatedAt: "2026-06-17"
  },
  {
    name: "USP-S | Kill Confirmed",
    marketHashName: "USP-S | Kill Confirmed (Field-Tested)",
    floorPrice: 65,
    priceHistory: history([55, 58, 57, 61, 60, 65]),
    change24h: 1.8,
    change7d: 7.9,
    change30d: 18.1,
    volume24h: 104,
    liquidity: "High",
    demandScore: 84,
    valueTier: "Core",
    source: SOURCE_LABEL,
    updatedAt: "2026-06-17"
  },
  {
    name: "AK-47 | Asiimov",
    marketHashName: "AK-47 | Asiimov (Field-Tested)",
    floorPrice: 45.5,
    priceHistory: history([38, 42, 40, 44, 43, 45.5]),
    change24h: 0.5,
    change7d: 3.6,
    change30d: 9.1,
    volume24h: 154,
    liquidity: "Very High",
    demandScore: 82,
    valueTier: "Core",
    source: SOURCE_LABEL,
    updatedAt: "2026-06-17"
  },
  {
    name: "AWP | Asiimov",
    marketHashName: "AWP | Asiimov (Field-Tested)",
    floorPrice: 110,
    priceHistory: history([95, 102, 99, 105, 108, 110]),
    change24h: -0.2,
    change7d: 2.2,
    change30d: 6.7,
    volume24h: 141,
    liquidity: "Very High",
    demandScore: 88,
    valueTier: "Premium",
    source: SOURCE_LABEL,
    updatedAt: "2026-06-17"
  },
  {
    name: "AK-47 | Redline",
    marketHashName: "AK-47 | Redline (Field-Tested)",
    floorPrice: 43,
    priceHistory: history([36, 38, 39, 41, 42, 43]),
    change24h: 0.2,
    change7d: 1.6,
    change30d: 7.2,
    volume24h: 312,
    liquidity: "Very High",
    demandScore: 83,
    valueTier: "Core",
    source: SOURCE_LABEL,
    updatedAt: "2026-06-17"
  },
  {
    name: "AWP | Atheris",
    marketHashName: "AWP | Atheris (Field-Tested)",
    floorPrice: 5,
    priceHistory: history([3.8, 4.1, 4.4, 4.7, 4.8, 5]),
    change24h: 1.0,
    change7d: 5.4,
    change30d: 20.6,
    volume24h: 476,
    liquidity: "Very High",
    demandScore: 79,
    valueTier: "Budget",
    source: SOURCE_LABEL,
    updatedAt: "2026-06-17"
  },
  {
    name: "AWP | Wildfire",
    marketHashName: "AWP | Wildfire (Field-Tested)",
    floorPrice: 92,
    priceHistory: history([78, 82, 85, 86, 89, 92]),
    change24h: 0.6,
    change7d: 4.1,
    change30d: 13.5,
    volume24h: 83,
    liquidity: "High",
    demandScore: 81,
    valueTier: "Core",
    source: SOURCE_LABEL,
    updatedAt: "2026-06-17"
  },
  {
    name: "AK-47 | Slate",
    marketHashName: "AK-47 | Slate (Field-Tested)",
    floorPrice: 6.5,
    priceHistory: history([5.1, 5.4, 5.8, 6.1, 6.3, 6.5]),
    change24h: 0.3,
    change7d: 2.8,
    change30d: 18.9,
    volume24h: 730,
    liquidity: "Very High",
    demandScore: 78,
    valueTier: "Budget",
    source: SOURCE_LABEL,
    updatedAt: "2026-06-17"
  },
  {
    name: "Desert Eagle | Blaze",
    marketHashName: "Desert Eagle | Blaze (Factory New)",
    floorPrice: 680,
    priceHistory: history([610, 625, 640, 655, 665, 680]),
    change24h: 0.5,
    change7d: 2.4,
    change30d: 7.1,
    volume24h: 13,
    liquidity: "Low",
    demandScore: 90,
    valueTier: "Premium",
    source: SOURCE_LABEL,
    updatedAt: "2026-06-17"
  },
  {
    name: "AK-47 | Fire Serpent",
    marketHashName: "AK-47 | Fire Serpent (Field-Tested)",
    floorPrice: 1650,
    priceHistory: history([1480, 1520, 1560, 1600, 1625, 1650]),
    change24h: 0.9,
    change7d: 3.4,
    change30d: 8.7,
    volume24h: 9,
    liquidity: "Low",
    demandScore: 93,
    valueTier: "Legendary",
    source: SOURCE_LABEL,
    updatedAt: "2026-06-17"
  }
];

export const marketRecordBySlug = new Map(
  marketRecords.map(record => [slugifySkinName(record.name), record])
);

export const marketRecordByName = new Map(
  marketRecords.map(record => [record.name.toLowerCase(), record])
);
