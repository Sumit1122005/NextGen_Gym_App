import type { Metadata } from "next";
import Image from "next/image";
import { Target, Heart, ShieldCheck, TrendingUp } from "lucide-react";
import PageHero from "@/components/shared/page-hero";
import SectionHeading from "@/components/shared/section-heading";
import FadeIn from "@/components/shared/fade-in";
import Stats from "@/components/sections/home/stats";
import { companyValues } from "@/data/careers";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn the story behind Elite Fitness Club — why we started, what we believe about training, and the coaches who make it happen.",
};

const valueIcons = [Target, Heart, ShieldCheck, TrendingUp];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="Built by people who never stopped training"
        description="Elite Fitness Club started as a single strength studio in 2012. Fourteen years later, it's a full fitness destination built around one idea: real coaching gets real results."
        image="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1600&auto=format&fit=crop"
      />

      <section className="section-container py-24">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <FadeIn direction="right">
            <div className="relative h-[420px] overflow-hidden rounded-2xl border border-white/10">
              <Image
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1200&auto=format&fit=crop"
                alt="Coach guiding a member through a lift at Elite Fitness Club"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </FadeIn>
          <FadeIn direction="left" delay={0.1}>
            <span className="eyebrow w-fit">Where It Started</span>
            <h2 className="mt-6 font-display text-3xl font-bold leading-tight md:text-4xl">
              A gym built on coaching, not just equipment
            </h2>
            <p className="mt-5 text-foreground/85 leading-relaxed">
              We opened our first floor with six barbells, two coaches, and a simple belief:
              most people don&apos;t need more motivation, they need a better plan and someone
              who notices when their form breaks down.
            </p>
            <p className="mt-4 text-foreground/85 leading-relaxed">
              That belief hasn&apos;t changed. Every program at Elite Fitness Club is coached in
              small groups or one-on-one, tracked over time, and adjusted the moment it stops
              working for you. We&apos;ve grown into six locations across the city, but the ratio
              of attention per member is still the number we protect most.
            </p>
          </FadeIn>
        </div>
      </section>

      <Stats />

      <section className="section-container py-24">
        <SectionHeading
          eyebrow="What We Stand For"
          title="The values that run every session"
          description="These aren't posters on a wall. They're how we hire, coach, and hold ourselves accountable."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {companyValues.map((value, i) => {
            const Icon = valueIcons[i % valueIcons.length];
            return (
              <FadeIn key={value.id} delay={i * 0.1}>
                <div className="glass-panel h-full p-6">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{value.description}</p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </section>

      <section className="section-container pb-24">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              img: "https://images.unsplash.com/photo-1549060279-7e168fce495a?q=80&w=800&auto=format&fit=crop",
              title: "6 Locations",
              copy: "Flagship clubs across the city, each with a full strength floor, studio, and recovery zone.",
            },
            {
              img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop",
              title: "45+ Certified Coaches",
              copy: "Every coach is certified and apprenticed in-house before training members solo.",
            },
            {
              img: "https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?q=80&w=800&auto=format&fit=crop",
              title: "8,500+ Members",
              copy: "A community that shows up for each other as much as it shows up for the workout.",
            },
          ].map((item, i) => (
            <FadeIn key={item.title} delay={i * 0.1}>
              <div className="overflow-hidden rounded-2xl border border-white/10">
                <div className="relative h-56 w-full">
                  <Image src={item.img} alt={item.title} fill className="object-cover" sizes="33vw" />
                </div>
                <div className="bg-surface/50 p-6">
                  <h3 className="font-display text-lg font-bold text-primary">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted">{item.copy}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>
    </>
  );
}
