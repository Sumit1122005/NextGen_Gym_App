"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Expand, ArrowRight } from "lucide-react";
import { galleryImages } from "@/data/gallery";
import SectionHeading from "@/components/shared/section-heading";
import FadeIn from "@/components/shared/fade-in";
import { Button } from "@/components/ui/button";
import Lightbox from "@/components/shared/lightbox";

export default function GalleryPreview() {
  const images = galleryImages.slice(0, 6);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="section-container py-24">
      <SectionHeading
        eyebrow="Inside The Club"
        title="A look at where the work happens"
        description="From the gym floor to the studio, take a glimpse at the space built to keep you training."
      />

      <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-3">
        {images.map((image, i) => (
          <FadeIn
            key={image.id}
            delay={(i % 3) * 0.08}
            className={i === 0 ? "col-span-2 row-span-2" : ""}
          >
            <button
              onClick={() => setOpenIndex(i)}
              className={`group relative block w-full overflow-hidden rounded-2xl border border-white/10 ${
                i === 0 ? "h-full min-h-[300px]" : "h-[145px] md:h-[190px]"
              }`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                <Expand className="h-6 w-6 text-white" />
              </div>
            </button>
          </FadeIn>
        ))}
      </div>

      <FadeIn className="mt-12 flex justify-center">
        <Button size="lg" variant="outline" asChild>
          <Link href="/gallery">
            View Full Gallery <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </FadeIn>

      <Lightbox
        images={images}
        openIndex={openIndex}
        onClose={() => setOpenIndex(null)}
        onNavigate={setOpenIndex}
      />
    </section>
  );
}
