"use client";

import { useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import { galleryImages, galleryCategories } from "@/data/gallery";
import Lightbox from "@/components/shared/lightbox";
import FadeIn from "@/components/shared/fade-in";
import { cn } from "@/lib/utils";

export default function GalleryGrid() {
  const [category, setCategory] = useState("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filtered =
    category === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === category);

  return (
    <div>
      <div className="mb-12 flex flex-wrap justify-center gap-2">
        {galleryCategories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              category === c
                ? "border-primary bg-primary text-primary-foreground"
                : "border-white/10 text-muted hover:border-primary/50 hover:text-primary"
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
        {filtered.map((img, i) => (
          <FadeIn key={img.id} delay={(i % 6) * 0.05} className="break-inside-avoid">
            <button
              onClick={() => setOpenIndex(i)}
              className="group relative block w-full overflow-hidden rounded-2xl border border-white/10"
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={600}
                height={i % 3 === 0 ? 750 : 450}
                className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all group-hover:bg-black/40 group-hover:opacity-100">
                <Expand className="h-6 w-6 text-white" />
              </div>
            </button>
          </FadeIn>
        ))}
      </div>

      <Lightbox
        images={filtered.map((img) => ({ src: img.src, alt: img.alt }))}
        openIndex={openIndex}
        onClose={() => setOpenIndex(null)}
        onNavigate={setOpenIndex}
      />
    </div>
  );
}
