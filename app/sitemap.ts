import type { MetadataRoute } from "next";

import { getAllSkins } from "@/lib/data/cs2-api";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const skins = await getAllSkins();
  const baseUrl = "https://artitrackz.com";

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1
    },
    ...skins.slice(0, 1000).map(skin => ({
      url: `${baseUrl}/skin/${skin.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: skin.market ? 0.85 : 0.55
    }))
  ];
}
