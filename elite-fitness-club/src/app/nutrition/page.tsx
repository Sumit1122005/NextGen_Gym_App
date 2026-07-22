import type { Metadata } from "next";
import Image from "next/image";
import * as Icons from "lucide-react";
import PageHero from "@/components/shared/page-hero";
import SectionHeading from "@/components/shared/section-heading";
import FadeIn from "@/components/shared/fade-in";
import { Button } from "@/components/ui/button";
import { mealPlans, nutritionTips } from "@/data/nutrition";

export const metadata: Metadata = {
  title: "Nutrition",
  description:
    "Explore Elite Fitness Club's nutrition coaching, sample meal plans, and practical tips for muscle gain, fat loss, and athletic performance.",
};

export default function NutritionPage() {
  return (
    <>
      <PageHero
        eyebrow="Nutrition"
        title="Training is half the equation"
        description="Our nutrition coaches build plans around your real life, not a generic template. Here's a preview of how we approach it."
        image="https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1600&auto=format&fit=crop"
      />

      <section className="section-container py-24">
        <SectionHeading
          eyebrow="Core Principles"
          title="Four habits behind every result we see"
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {nutritionTips.map((tip, i) => {
            const Icon = (Icons as any)[tip.icon] ?? Icons.Salad;
            return (
              <FadeIn key={tip.id} delay={i * 0.1}>
                <div className="glass-panel h-full p-6 text-center">
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold">{tip.title}</h3>
                  <p className="mt-2 text-sm text-muted">{tip.description}</p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </section>

      <section className="section-container pb-24">
        <SectionHeading
          eyebrow="Sample Plans"
          title="Meal plans built around your goal"
          description="These are illustrative starting points. Every member gets a version customized to their calorie needs, allergies, and preferences."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {mealPlans.map((plan, i) => (
            <FadeIn key={plan.id} delay={i * 0.1}>
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-surface/50">
                <div className="relative h-48 w-full">
                  <Image src={plan.image} alt={plan.name} fill className="object-cover" sizes="33vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                  <span className="absolute bottom-3 left-4 rounded-full bg-primary/90 px-3 py-1 text-xs font-semibold text-primary-foreground">
                    {plan.goal}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg font-bold">{plan.name}</h3>
                  <p className="mt-1 text-xs text-primary">{plan.calories}</p>
                  <p className="mt-3 text-sm text-muted">{plan.description}</p>
                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                    {plan.meals.map((meal) => (
                      <li key={meal.name} className="text-sm">
                        <span className="font-semibold text-foreground/90">{meal.name}: </span>
                        <span className="text-muted">{meal.items}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="section-container pb-24">
        <div className="glass-panel flex flex-col items-center gap-4 p-10 text-center md:p-16">
          <h2 className="font-display text-2xl font-bold md:text-3xl">
            Want a plan built specifically for you?
          </h2>
          <p className="max-w-xl text-muted">
            Book a free consultation with one of our nutrition coaches and get a plan tailored to your goals, schedule, and preferences.
          </p>
          <Button size="lg" asChild>
            <a href="/contact">Book Free Consultation</a>
          </Button>
        </div>
      </section>
    </>
  );
}
