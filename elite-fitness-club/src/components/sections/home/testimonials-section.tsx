"use client";

import Image from "next/image";
import { Star, Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import SectionHeading from "@/components/shared/section-heading";
import FadeIn from "@/components/shared/fade-in";

export default function TestimonialsSection() {
  const loop = [...testimonials, ...testimonials];

  return (
    <section className="overflow-hidden py-24">
      <div className="section-container">
        <SectionHeading
          eyebrow="Member Voices"
          title="Don't take our word for it"
          description="Thousands of members train with us every week. Here's what a few of them have to say."
        />
      </div>

      <FadeIn className="group mt-14 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max gap-6 animate-marquee group-hover:[animation-play-state:paused]">
          {loop.map((testimonial, i) => (
            <div
              key={`${testimonial.id}-${i}`}
              className="flex w-[340px] shrink-0 flex-col rounded-2xl border border-white/10 bg-surface/50 p-6"
            >
              <Quote className="h-6 w-6 text-primary/60" />
              <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/85">
                {testimonial.quote}
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="relative h-11 w-11 overflow-hidden rounded-full">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                    sizes="44px"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold">{testimonial.name}</p>
                  <p className="text-xs text-muted">{testimonial.role}</p>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {Array.from({ length: testimonial.rating }).map((_, idx) => (
                    <Star key={idx} className="h-3.5 w-3.5 fill-primary text-primary" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}
