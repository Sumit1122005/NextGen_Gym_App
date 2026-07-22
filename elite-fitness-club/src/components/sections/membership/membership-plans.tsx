"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { pricingPlans } from "@/data/pricing";
import FadeIn from "@/components/shared/fade-in";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function MembershipPlans() {
  const [yearly, setYearly] = useState(false);

  return (
    <div>
      <div className="mb-12 flex justify-center">
        <div className="flex items-center gap-1 rounded-full border border-white/10 bg-surface2/60 p-1">
          <button
            onClick={() => setYearly(false)}
            className={cn(
              "rounded-full px-5 py-2 text-sm font-medium transition-colors",
              !yearly ? "bg-primary text-primary-foreground" : "text-muted"
            )}
          >
            Monthly
          </button>
          <button
            onClick={() => setYearly(true)}
            className={cn(
              "flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-colors",
              yearly ? "bg-primary text-primary-foreground" : "text-muted"
            )}
          >
            Yearly
            <span className="rounded-full bg-black/20 px-2 py-0.5 text-[10px] font-semibold">
              Save 15%
            </span>
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {pricingPlans.map((plan, i) => (
          <FadeIn key={plan.id} delay={i * 0.1}>
            <div
              className={cn(
                "relative flex h-full flex-col rounded-2xl border p-8",
                plan.featured
                  ? "border-primary/50 bg-gradient-to-b from-primary/10 to-transparent shadow-glow lg:scale-105"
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
                  ₹
                  {(yearly
                    ? Math.round(plan.yearlyPrice / 12)
                    : plan.monthlyPrice
                  ).toLocaleString("en-IN")}
                </span>
                <span className="pb-1 text-sm text-muted">/month</span>
              </div>
              {yearly && (
                <p className="mt-1 text-xs text-primary">
                  Billed ₹{plan.yearlyPrice.toLocaleString("en-IN")} yearly
                </p>
              )}
              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm text-foreground/85"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button asChild className="mt-8" variant={plan.featured ? "default" : "outline"}>
                <a href="/contact">Choose {plan.name}</a>
              </Button>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
