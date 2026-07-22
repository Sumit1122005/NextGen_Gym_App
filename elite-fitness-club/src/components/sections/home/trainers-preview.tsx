"use client";

import Link from "next/link";
import Image from "next/image";
import { Instagram, Twitter, Linkedin, ArrowRight } from "lucide-react";
import { trainers } from "@/data/trainers";
import SectionHeading from "@/components/shared/section-heading";
import FadeIn from "@/components/shared/fade-in";
import { Button } from "@/components/ui/button";

export default function TrainersPreview() {
  return (
    <section className="section-container py-24">
      <SectionHeading
        eyebrow="Meet The Coaches"
        title="Trainers who obsess over your results"
        description="Every coach on our floor is certified, experienced, and personally invested in the number you're chasing."
      />

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {trainers.slice(0, 4).map((trainer, i) => (
          <FadeIn key={trainer.id} delay={i * 0.1}>
            <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-surface/50">
              <div className="relative h-72 w-full overflow-hidden">
                <Image
                  src={trainer.image}
                  alt={trainer.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                <div className="absolute bottom-0 flex w-full items-center justify-center gap-2 p-4 opacity-0 transition-opacity group-hover:opacity-100">
                  {[Instagram, Twitter, Linkedin].map((Icon, idx) => (
                    <a
                      key={idx}
                      href="#"
                      aria-label="Trainer social link"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-primary hover:text-primary-foreground"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg font-bold">{trainer.name}</h3>
                <p className="text-sm text-primary">{trainer.role}</p>
                <p className="mt-1 text-xs text-muted">{trainer.experience} experience</p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>

      <FadeIn className="mt-12 flex justify-center">
        <Button size="lg" variant="outline" asChild>
          <Link href="/trainers">
            Meet The Full Team <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </FadeIn>
    </section>
  );
}
