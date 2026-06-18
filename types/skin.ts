export type RarityName =
  | "Consumer Grade"
  | "Industrial Grade"
  | "Mil-Spec Grade"
  | "Restricted"
  | "Classified"
  | "Covert"
  | "Contraband"
  | "Extraordinary"
  | "Weapon Skin";

export type Liquidity = "Very High" | "High" | "Medium" | "Low" | "Collector";

export type PricePoint = {
  label: string;
  price: number;
};

export type MarketRecord = {
  name: string;
  marketHashName?: string;
  floorPrice: number;
  priceHistory: PricePoint[];
  change24h: number;
  change7d: number;
  change30d: number;
  volume24h: number;
  liquidity: Liquidity;
  demandScore: number;
  valueTier: "Budget" | "Core" | "Premium" | "Legendary";
  source: string;
  updatedAt: string;
  notes?: string;
};

export type ApiSkin = {
  id: string;
  name: string;
  description?: string;
  weapon?: {
    id?: string;
    weapon_id?: number;
    name?: string;
  };
  category?: {
    id?: string;
    name?: string;
  };
  pattern?: {
    id?: string;
    name?: string;
  };
  min_float?: number;
  max_float?: number;
  rarity?: {
    id?: string;
    name?: RarityName | string;
    color?: string;
  };
  paint_index?: string;
  stattrak?: boolean;
  souvenir?: boolean;
  collections?: Array<{
    id?: string;
    name?: string;
    image?: string;
  }>;
  crates?: Array<{
    id?: string;
    name?: string;
    image?: string;
  }>;
  team?: {
    id?: string;
    name?: string;
  };
  legacy_model?: boolean;
  image?: string;
};

export type Skin = {
  id: string;
  name: string;
  slug: string;
  description: string;
  image?: string;
  weapon: string;
  weaponId?: number;
  category: string;
  pattern?: string;
  rarity: RarityName | string;
  rarityColor?: string;
  paintIndex?: string;
  minFloat?: number;
  maxFloat?: number;
  stattrak: boolean;
  souvenir: boolean;
  collections: Array<{
    id?: string;
    name: string;
    image?: string;
  }>;
  crates: Array<{
    id?: string;
    name: string;
    image?: string;
  }>;
  market?: MarketRecord;
};

export type SearchSkin = Pick<
  Skin,
  "id" | "name" | "slug" | "image" | "weapon" | "category" | "rarity"
> & {
  price?: number;
  change7d?: number;
};

export type CollectionSummary = {
  id: string;
  name: string;
  image?: string;
  count: number;
  slug: string;
  featuredSkins: Skin[];
};

export type WeaponCategorySummary = {
  id: string;
  name: string;
  count: number;
  image?: string;
  featuredSkins: Skin[];
};
