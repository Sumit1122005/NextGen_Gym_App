"use client";

import Link from "next/link";
import Image from "next/image";
import * as Icons from "lucide-react";
import { ArrowUpRight } from "lucide-react";
import { programs } from "@/data/programs";
import SectionHeading from "@/components/shared/section-heading";
import FadeIn from "@/components/shared/fade-in";
import { Button } from "@/components/ui/button";

export default function ProgramsPreview() {
  return (
    <section className="section-container py-24">
      <SectionHeading
        eyebrow="Our Programs"
        title="Find the training style built for your goals"
        description="From strength foundations to combat conditioning, every program is coached, progressive, and designed to keep results coming."
      />

      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {programs.slice(0, 6).map((program, i) => {
          const Icon = (Icons as any)[program.icon] ?? Icons.Dumbbell;
          return (
            <FadeIn key={program.id} delay={(i % 3) * 0.1}>
              <Link
                href={`/programs#${program.slug}`}
                className="group relative block h-80 overflow-hidden rounded-2xl border border-white/10"
              >
                <Image
                  src={program.image}
                  alt={program.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-between p-6">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/90 text-primary-foreground">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-white/20 bg-black/30 px-3 py-1 text-xs text-white backdrop-blur-sm">
                      {program.level}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                      {program.category} · {program.duration}
                    </span>
                    <h3 className="mt-1 flex items-center gap-2 font-display text-xl font-bold">
                      {program.title}
                      <ArrowUpRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
                    </h3>
                    <p className="mt-1 line-clamp-2 text-sm text-muted">
                      {program.description}
                    </p>
                  </div>
                </div>
              </Link>
            </FadeIn>
          );
        })}
      </div>

      <FadeIn className="mt-12 flex justify-center">
        <Button size="lg" variant="outline" asChild>
          <Link href="/programs">View All Programs</Link>
        </Button>
      </FadeIn>
    </section>
  );
}
