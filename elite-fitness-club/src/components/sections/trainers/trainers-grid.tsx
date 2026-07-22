"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Instagram, Twitter, Linkedin, Award } from "lucide-react";
import { trainers } from "@/data/trainers";
import FadeIn from "@/components/shared/fade-in";
import { cn } from "@/lib/utils";

export default function TrainersGrid() {
  const specialties = useMemo(() => {
    const all = new Set<string>();
    trainers.forEach((t) => t.specialties.forEach((s) => all.add(s)));
    return ["All", ...Array.from(all)];
  }, []);

  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All"
      ? trainers
      : trainers.filter((t) => t.specialties.includes(filter));

  return (
    <div>
      <div className="mb-12 flex flex-wrap justify-center gap-2">
        {specialties.map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              filter === s
                ? "border-primary bg-primary text-primary-foreground"
                : "border-white/10 text-muted hover:border-primary/50 hover:text-primary"
            )}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((trainer, i) => (
          <FadeIn key={trainer.id} delay={(i % 3) * 0.1}>
            <div className="group overflow-hidden rounded-2xl border border-white/10 bg-surface/50">
              <div className="relative h-80 overflow-hidden">
                <Image
                  src={trainer.image}
                  alt={trainer.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 flex justify-center gap-2 p-4 opacity-0 transition-opacity group-hover:opacity-100">
                  {trainer.social.instagram && (
                    <a href={trainer.social.instagram} aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm hover:bg-primary hover:text-primary-foreground">
                      <Instagram className="h-4 w-4" />
                    </a>
                  )}
                  {trainer.social.twitter && (
                    <a href={trainer.social.twitter} aria-label="Twitter" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm hover:bg-primary hover:text-primary-foreground">
                      <Twitter className="h-4 w-4" />
                    </a>
                  )}
                  {trainer.social.linkedin && (
                    <a href={trainer.social.linkedin} aria-label="LinkedIn" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm hover:bg-primary hover:text-primary-foreground">
                      <Linkedin className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold">{trainer.name}</h3>
                <p className="text-sm text-primary">{trainer.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{trainer.bio}</p>
                <div className="mt-4 flex items-center gap-1.5 text-xs text-muted">
                  <Award className="h-3.5 w-3.5 text-primary" /> {trainer.experience} experience
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {trainer.specialties.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
