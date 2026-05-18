"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

type ProductGalleryProps = {
  images: string[];
  alt: string;
};

export function ProductGallery({ images, alt }: ProductGalleryProps) {
  const [active, setActive] = useState(0);

  if (images.length === 0) {
    return (
      <div className="text-muted-foreground flex aspect-square w-full items-center justify-center rounded-2xl border border-dashed border-border bg-muted text-sm shadow-inner">
        Görsel yok
      </div>
    );
  }

  const main = images[active] ?? images[0];

  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-start">
      <div className="flex gap-2 overflow-x-auto pb-1 md:flex-col md:overflow-visible md:gap-3">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Görsel ${i + 1}`}
            aria-current={i === active ? "true" : undefined}
            className={cn(
              "relative size-14 shrink-0 overflow-hidden rounded-xl border bg-muted md:size-[4.75rem]",
              i === active
                ? "border-primary shadow-md ring-2 ring-primary/25"
                : "border-border/80 opacity-85 hover:border-primary/30 hover:opacity-100",
            )}
          >
            <Image src={src} alt="" fill sizes="80px" className="object-cover" />
          </button>
        ))}
      </div>
      <div className="bg-muted ring-border relative aspect-square w-full flex-1 overflow-hidden rounded-2xl shadow-lg ring-1">
        <Image
          src={main}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
          priority
        />
      </div>
    </div>
  );
}
