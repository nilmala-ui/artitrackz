import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/home/section-heading";
import { MotionReveal } from "@/components/ui/motion-reveal";
import type { CollectionSummary } from "@/types/skin";

export function CollectionGrid({ collections }: { collections: CollectionSummary[] }) {
  if (collections.length === 0) return null;

  return (
    <MotionReveal>
      <section id="collections" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-10 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured collections"
          title="Browse by collection"
          description="Collection-level discovery turns the catalog into a richer, CSGOStash-style exploration surface."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {collections.map(collection => (
            <Card
              key={collection.id}
              className="premium-card group overflow-hidden rounded-2xl"
            >
              <Link href={`/?collection=${collection.slug}`} className="block outline-none">
                <div className="relative h-48 overflow-hidden bg-[radial-gradient(circle_at_50%_0%,rgb(246_189_43_/_0.1),transparent_50%),#0c0b0a]">
                  {collection.image ? (
                    <Image
                      src={collection.image}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, 360px"
                      className="object-contain p-10 transition-transform duration-700 group-hover:scale-110"
                    />
                  ) : null}
                </div>
                <div className="p-6">
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <h3 className="font-display text-2xl font-black tracking-tight">{collection.name}</h3>
                    <div className="flex size-8 items-center justify-center rounded-lg border border-primary/20 bg-primary/5 opacity-0 transition-opacity group-hover:opacity-100">
                      <ArrowUpRight className="size-4 text-primary" aria-hidden="true" />
                    </div>
                  </div>
                  <p className="text-xs font-semibold leading-relaxed text-muted-foreground/70 uppercase tracking-wider">
                    {collection.count} indexed skins · {collection.featuredSkins.slice(0, 2).map(skin => skin.weapon).join(", ")}
                  </p>
                </div>
              </Link>
            </Card>
          ))}
        </div>
      </section>
    </MotionReveal>
  );
}
