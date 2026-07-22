"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { pricingPlans } from "@/data/pricing";
import SectionHeading from "@/components/shared/section-heading";
import FadeIn from "@/components/shared/fade-in";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function MembershipPreview() {
  return (
    <section className="section-container py-24">
      <SectionHeading
        eyebrow="Membership"
        title="Membership plans that scale with your ambition"
        description="No hidden fees, no long-term traps. Pick the plan that matches how seriously you want to train."
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {pricingPlans.map((plan, i) => (
          <FadeIn key={plan.id} delay={i * 0.1}>
            <div
              className={cn(
                "relative flex h-full flex-col rounded-2xl border p-8",
                plan.featured
                  ? "border-primary/50 bg-gradient-to-b from-primary/10 to-transparent shadow-glow"
                  : "border-white/10 bg-surface/50"
              )}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-8 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                  Most Popular
                </span>
              )}
              <h3 className="font-display text-2xl font-bold">{plan.name}</h3>
              <p className="mt-1 text-sm text-muted">{plan.tagline}</p>
              <div className="mt-6 flex items-end gap-1">
                <span className="font-display text-4xl font-bold">
                  ₹{plan.monthlyPrice.toLocaleString("en-IN")}
                </span>
                <span className="pb-1 text-sm text-muted">/month</span>
              </div>
              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-foreground/85">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                asChild
                className="mt-8"
                variant={plan.featured ? "default" : "outline"}
              >
                <Link href="/membership">Choose {plan.name}</Link>
              </Button>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
