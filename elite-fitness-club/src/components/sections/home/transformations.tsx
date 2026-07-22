"use client";

import { useState } from "react";
import Image from "next/image";
import { transformations } from "@/data/testimonials";
import SectionHeading from "@/components/shared/section-heading";
import FadeIn from "@/components/shared/fade-in";
import { cn } from "@/lib/utils";

export default function Transformations() {
  const [active, setActive] = useState(0);
  const t = transformations[active];

  return (
    <section className="section-container py-24">
      <SectionHeading
        eyebrow="Real Results"
        title="Transformation stories, not stock photos"
        description="Every result below belongs to a real member who followed a real program. Here's the proof training with intention works."
      />

      <div className="mt-14 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        <FadeIn>
          <div className="grid grid-cols-2 gap-3 overflow-hidden rounded-2xl border border-white/10">
            <div className="relative h-[420px]">
              <Image
                src={t.beforeImage}
                alt={`${t.name} before transformation`}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
              <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                Before
              </span>
            </div>
            <div className="relative h-[420px]">
              <Image
                src={t.afterImage}
                alt={`${t.name} after transformation`}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
              <span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary-foreground">
                After
              </span>
            </div>
          </div>
        </FadeIn>

        <FadeIn direction="left" delay={0.1}>
          <div className="glass-panel p-8">
            <span className="font-display text-4xl font-bold text-primary">{t.stat}</span>
            <h3 className="mt-4 font-display text-2xl font-bold">{t.name}</h3>
            <p className="mt-1 text-sm text-muted">
              {t.program} &middot; {t.duration}
            </p>
            <p className="mt-4 text-foreground/85 leading-relaxed">{t.result}</p>

            <div className="mt-8 flex gap-2">
              {transformations.map((item, i) => (
                <button
                  key={item.id}
                  onClick={() => setActive(i)}
                  aria-label={`Show ${item.name}'s transformation`}
                  className={cn(
                    "h-1.5 flex-1 rounded-full transition-colors",
                    i === active ? "bg-primary" : "bg-white/10 hover:bg-white/20"
                  )}
                />
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
