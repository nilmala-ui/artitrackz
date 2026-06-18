import {
  getBudgetPicks,
  getFeaturedCollections,
  getHighestValueSkins,
  getMarketMovers,
  getPopularSkins,
  getRareSpotlight,
  getRecommendedSkins,
  getTrendingSkins,
  getWeaponCategories
} from "@/lib/data/homepage";
import { getAllSkins, getSearchIndex } from "@/lib/data/cs2-api";
import { HeroSection } from "@/components/home/hero-section";
import { SkinRail } from "@/components/home/skin-rail";
import { CollectionGrid } from "@/components/home/collection-grid";
import { WeaponCategoryGrid } from "@/components/home/weapon-category-grid";
import { MarketMovers } from "@/components/home/market-movers";
import { RareSpotlight } from "@/components/home/rare-spotlight";
import { EditorialGrid } from "@/components/home/editorial-grid";
import { PricingDisclaimer } from "@/components/home/pricing-disclaimer";
import { RecentlyViewedRail } from "@/components/search/recently-viewed";

export const revalidate = 3600;

export default async function Home() {
  const [skins, searchIndex] = await Promise.all([getAllSkins(), getSearchIndex()]);
  const trending = getTrendingSkins(skins);
  const popular = getPopularSkins(skins);
  const collections = getFeaturedCollections(skins);
  const categories = getWeaponCategories(skins);
  const movers = getMarketMovers(skins);
  const spotlight = getRareSpotlight(skins);
  const highestValue = getHighestValueSkins(skins);
  const budget = getBudgetPicks(skins);
  const recommended = getRecommendedSkins(skins);

  return (
    <main>
      <HeroSection
        searchIndex={searchIndex}
        spotlight={spotlight}
        totalSkins={skins.length}
        pricedSkins={searchIndex.filter(item => item.price).length}
      />
      <SkinRail
        id="trending"
        eyebrow="Trending skins"
        title="What collectors are watching"
        description="Fast-moving skins with strong recent momentum across the tracked market index."
        skins={trending}
      />
      <SkinRail
        eyebrow="Popular skins"
        title="High-liquidity favorites"
        description="Liquid skins with strong demand, strong identity, and enough volume to matter."
        skins={popular}
      />
      <CollectionGrid collections={collections} />
      <WeaponCategoryGrid categories={categories} />
      <PricingDisclaimer pricedCount={searchIndex.filter(item => item.price).length} />
      <MarketMovers skins={movers} />
      <RareSpotlight skin={spotlight} />
      <SkinRail
        eyebrow="Highest value skins"
        title="Top-end collector inventory"
        description="Legendary skins and rare items where liquidity, provenance, and timing matter most."
        skins={highestValue}
        dense
      />
      <SkinRail
        eyebrow="Budget skin picks"
        title="Premium look, lower buy-in"
        description="Affordable skins with healthy demand and strong visual identity."
        skins={budget}
        dense
      />
      <SkinRail
        eyebrow="Recommended skins"
        title="Balanced discovery picks"
        description="A blended rail using demand, liquidity, trend, and recognizability."
        skins={recommended}
      />
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <RecentlyViewedRail
          fallback={recommended.slice(0, 6).map(skin => ({
            name: skin.name,
            slug: skin.slug,
            image: skin.image,
            price: skin.market?.floorPrice,
            rarity: skin.rarity
          }))}
        />
      </section>
      <EditorialGrid />
    </main>
  );
}
