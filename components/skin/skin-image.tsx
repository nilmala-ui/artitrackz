import Image from "next/image";
import { Crosshair } from "lucide-react";

import { cn } from "@/lib/utils";

export function SkinImage({
  src,
  alt,
  className,
  priority = false
}: {
  src?: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  if (!src) {
    return (
      <div
        className={cn(
          "flex aspect-[4/3] w-full items-center justify-center rounded-md border border-dashed border-primary/20 bg-black/30",
          className
        )}
      >
        <Crosshair className="size-10 text-primary/50" aria-hidden="true" />
        <span className="sr-only">No image available for {alt}</span>
      </div>
    );
  }

  return (
    <div className={cn("relative aspect-[4/3] w-full overflow-hidden", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 90vw, (max-width: 1200px) 40vw, 360px"
        className="object-contain drop-shadow-[0_24px_28px_rgb(0_0_0_/_0.55)] transition-transform duration-500 group-hover:scale-105"
      />
    </div>
  );
}
