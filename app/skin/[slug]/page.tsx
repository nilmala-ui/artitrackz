import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getAllSkins, getSkinBySlug } from "@/lib/data/cs2-api";
import { SkinPageContent } from "@/components/skin/skin-page-content";

export const revalidate = 3600;

export async function generateStaticParams() {
  const skins = await getAllSkins();

  // Pre-render the top 48 skins (those with market data first)
  return skins
    .sort((a, b) => (b.market ? 1 : 0) - (a.market ? 1 : 0))
    .slice(0, 48)
    .map(skin => ({
      slug: skin.slug
    }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const skin = await getSkinBySlug(slug);

  if (!skin) {
    return {
      title: "Skin not found"
    };
  }

  return {
    title: `${skin.name} | Price Index & Skin Intelligence | ArtiTrackz`,
    description: `${skin.name} CS2 skin analytics, market context, inspect command, collection information, and related recommendations.`,
    openGraph: {
      title: `${skin.name} - CS2 Skin Analytics`,
      description: skin.description,
      images: skin.image ? [{ url: skin.image }] : undefined,
      type: "article"
    }
  };
}

export default async function SkinPage({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  const { slug } = await params;
  const [skin, skins] = await Promise.all([
    getSkinBySlug(slug),
    getAllSkins()
  ]);

  if (!skin) {
    notFound();
  }

  return <SkinPageContent skin={skin} skins={skins} />;
}
