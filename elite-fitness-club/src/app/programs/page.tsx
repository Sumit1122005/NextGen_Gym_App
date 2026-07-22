import type { Metadata } from "next";
import Image from "next/image";
import * as Icons from "lucide-react";
import { Clock, ArrowRight } from "lucide-react";
import PageHero from "@/components/shared/page-hero";
import FadeIn from "@/components/shared/fade-in";
import { Button } from "@/components/ui/button";
import { programs } from "@/data/programs";

export const metadata: Metadata = {
  title: "Programs",
  description:
    "Explore Elite Fitness Club's training programs — from strength foundations to boxing conditioning, HIIT, yoga, and athletic performance.",
};

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        eyebrow="Programs"
        title="Every program is a plan, not just a class"
        description="Pick a training style below. Each program includes structured progression, small-group coaching, and a clear way to measure progress."
        image="https://images.unsplash.com/photo-1517964603305-3b1a0e0f5c3a?q=80&w=1600&auto=format&fit=crop"
      />

      <section className="section-container py-24">
        <div className="flex flex-col gap-20">
          {programs.map((program, i) => {
            const Icon = (Icons as any)[program.icon] ?? Icons.Dumbbell;
            const reversed = i % 2 === 1;
            return (
              <div
                key={program.id}
                id={program.slug}
                className={`grid scroll-mt-28 gap-10 lg:grid-cols-2 lg:items-center ${
                  reversed ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <FadeIn direction={reversed ? "left" : "right"}>
                  <div className="relative h-80 overflow-hidden rounded-2xl border border-white/10 lg:h-[420px]">
                    <Image
                      src={program.image}
                      alt={program.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                </FadeIn>
                <FadeIn direction={reversed ? "right" : "left"} delay={0.1}>
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="mt-5 block text-xs font-semibold uppercase tracking-wider text-primary">
                    {program.category}
                  </span>
                  <h2 className="mt-2 font-display text-3xl font-bold leading-tight md:text-4xl">
                    {program.title}
                  </h2>
                  <p className="mt-4 text-foreground/85 leading-relaxed">
                    {program.longDescription}
                  </p>
                  <div className="mt-5 flex items-center gap-4 text-sm text-muted">
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-4 w-4 text-primary" /> {program.duration}
                    </span>
                    <span className="rounded-full border border-white/10 px-3 py-1 text-xs">
                      {program.level}
                    </span>
                  </div>
                  <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                    {program.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-2 text-sm text-foreground/80"
                      >
                        <Icons.Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                  <Button className="mt-8" asChild>
                    <a href="/membership">
                      Join This Program <ArrowRight className="h-4 w-4" />
                    </a>
                  </Button>
                </FadeIn>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
