"use client";

import Image from "next/image";
import { useState } from "react";
import { product } from "@/data/siteContent";

const views = [
  { key: "front", src: product.images.front, label: "Front of pack" },
  { key: "back", src: product.images.back, label: "Back of pack — usage & details" },
] as const;

export function ProductGallery() {
  const [active, setActive] = useState<(typeof views)[number]>(views[0]);

  return (
    <div>
      <div className="relative flex aspect-[3/4] items-center justify-center overflow-hidden rounded-3xl bg-water-gradient p-8">
        <Image
          src={active.src}
          alt={`Septic Sure Bio-Active Septic Tank Treatment Powder — ${active.label}`}
          width={772}
          height={1024}
          sizes="(min-width: 1024px) 480px, 90vw"
          className="h-full w-auto object-contain drop-shadow-xl"
          priority
        />
      </div>
      <div className="mt-4 flex justify-center gap-3">
        {views.map((view) => (
          <button
            key={view.key}
            type="button"
            onClick={() => setActive(view)}
            aria-pressed={active.key === view.key}
            aria-label={`Show ${view.label}`}
            className={`relative h-20 w-16 overflow-hidden rounded-xl border-2 p-1 transition-colors ${
              active.key === view.key
                ? "border-aqua-600"
                : "border-navy-100 hover:border-aqua-300"
            }`}
          >
            <Image
              src={view.src}
              alt=""
              fill
              sizes="64px"
              className="object-contain"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
