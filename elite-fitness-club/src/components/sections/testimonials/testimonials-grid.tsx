import Image from "next/image";
import { Star, Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import FadeIn from "@/components/shared/fade-in";

export default function TestimonialsGrid() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {testimonials.map((t, i) => (
        <FadeIn key={t.id} delay={(i % 3) * 0.1}>
          <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-surface/50 p-6">
            <Quote className="h-6 w-6 text-primary/60" />
            <div className="mt-3 flex gap-1">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  className={`h-4 w-4 ${
                    idx < t.rating ? "fill-primary text-primary" : "text-white/15"
                  }`}
                />
              ))}
            </div>
            <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/85">
              &ldquo;{t.quote}&rdquo;
            </p>
            <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
              <div className="relative h-11 w-11 overflow-hidden rounded-full">
                <Image src={t.image} alt={t.name} fill className="object-cover" sizes="44px" />
              </div>
              <div>
                <p className="font-display text-sm font-semibold">{t.name}</p>
                <p className="text-xs text-muted">{t.role}</p>
              </div>
            </div>
          </div>
        </FadeIn>
      ))}
    </div>
  );
}
