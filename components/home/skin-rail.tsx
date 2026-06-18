import { SkinCard } from "@/components/skin/skin-card";
import { MotionReveal } from "@/components/ui/motion-reveal";
import { SectionHeading } from "@/components/home/section-heading";
import type { Skin } from "@/types/skin";

export function SkinRail({
  id,
  eyebrow,
  title,
  description,
  skins,
  dense = false
}: {
  id?: string;
  eyebrow: string;
  title: string;
  description?: string;
  skins: Skin[];
  dense?: boolean;
}) {
  if (skins.length === 0) return null;

  return (
    <MotionReveal className="scroll-mt-24" delay={0.05}>
      <section id={id} className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <div
          className={
            dense
              ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              : "grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          }
        >
          {skins.map((skin, index) => (
            <SkinCard key={skin.slug} skin={skin} compact priority={index < 2} />
          ))}
        </div>
      </section>
    </MotionReveal>
  );
}
