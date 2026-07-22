"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { ArrowRight, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        ".hero-eyebrow",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6 }
      )
        .fromTo(
          ".hero-line",
          { opacity: 0, y: 60 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.12 },
          "-=0.3"
        )
        .fromTo(
          ".hero-sub",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6 },
          "-=0.4"
        )
        .fromTo(
          ".hero-cta",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 },
          "-=0.4"
        )
        .fromTo(
          ".hero-stat",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 },
          "-=0.3"
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24"
    >
      <Image
        src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1600&auto=format&fit=crop"
        alt="Athlete training at Elite Fitness Club"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/85 to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(163,255,18,0.15),transparent_55%)]" />
      <div className="absolute inset-0 bg-grid-pattern bg-[size:64px_64px] opacity-[0.03]" />

      <div className="section-container relative flex flex-col gap-10">
        <div className="max-w-4xl">
          <span className="hero-eyebrow eyebrow mb-6 w-fit">
            Indore&apos;s Premium Fitness Destination
          </span>
          <h1 className="font-display text-[13vw] font-bold leading-[0.95] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
            <span className="hero-line block overflow-hidden">
              TRAIN LIKE
            </span>
            <span className="hero-line block overflow-hidden text-gradient">
              YOUR BEST SELF
            </span>
            <span className="hero-line block overflow-hidden">
              IS WATCHING
            </span>
          </h1>
          <p className="hero-sub mt-6 max-w-xl text-lg text-muted">
            Strength coaching, metabolic conditioning, and recovery, engineered by expert
            trainers and backed by a community that shows up. This is fitness without
            compromise.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <Button size="lg" asChild className="hero-cta">
            <Link href="/membership">
              Start Your Transformation <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="glass" asChild className="hero-cta">
            <Link href="/about">
              <PlayCircle className="h-5 w-5" /> Watch The Story
            </Link>
          </Button>
        </div>

        <div className="grid max-w-2xl grid-cols-3 gap-6 border-t border-white/10 pt-8">
          <div className="hero-stat">
            <p className="font-display text-3xl font-bold text-primary md:text-4xl">8500+</p>
            <p className="text-sm text-muted">Active Members</p>
          </div>
          <div className="hero-stat">
            <p className="font-display text-3xl font-bold text-primary md:text-4xl">45+</p>
            <p className="text-sm text-muted">Expert Trainers</p>
          </div>
          <div className="hero-stat">
            <p className="font-display text-3xl font-bold text-primary md:text-4xl">14</p>
            <p className="text-sm text-muted">Years Running</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-muted md:flex">
        <span className="tracking-widest">SCROLL</span>
        <div className="h-10 w-[1px] animate-pulse-glow bg-gradient-to-b from-primary to-transparent" />
      </div>
    </section>
  );
}
