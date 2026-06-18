import Link from "next/link";

import { Card } from "@/components/ui/card";
import { SkinImage } from "@/components/skin/skin-image";
import { SectionHeading } from "@/components/home/section-heading";
import { MotionReveal } from "@/components/ui/motion-reveal";
import type { WeaponCategorySummary } from "@/types/skin";

export function WeaponCategoryGrid({ categories }: { categories: WeaponCategorySummary[] }) {
  if (categories.length === 0) return null;

  return (
    <MotionReveal>
      <section id="categories" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-10 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Weapon categories"
          title="Explore by weapon"
          description="Jump into the most important weapon families and discover skins without relying on exact names."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map(category => (
            <Link key={category.id} href={`/?weapon=${category.id}`} className="group outline-none">
              <Card className="premium-card h-full overflow-hidden rounded-2xl">
                <div className="bg-[radial-gradient(circle_at_50%_0%,rgb(246_189_43_/_0.12),transparent_50%),#0c0b0a] p-6">
                  <SkinImage 
                    src={category.image} 
                    alt={category.name} 
                    className="transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-2xl font-black tracking-tight">{category.name}</h3>
                  <p className="mt-1 text-xs font-bold uppercase tracking-widest text-muted-foreground/60">{category.count} skins</p>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </MotionReveal>
  );
}
