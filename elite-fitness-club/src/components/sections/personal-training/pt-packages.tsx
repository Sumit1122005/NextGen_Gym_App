"use client";

import { Check } from "lucide-react";
import { ptPackages } from "@/data/pricing";
import FadeIn from "@/components/shared/fade-in";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function PTPackages() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {ptPackages.map((pkg, i) => (
        <FadeIn key={pkg.id} delay={i * 0.1}>
          <div
            className={cn(
              "flex h-full flex-col rounded-2xl border p-8",
              i === 1
                ? "border-primary/50 bg-gradient-to-b from-primary/10 to-transparent shadow-glow"
                : "border-white/10 bg-surface/50"
            )}
          >
            <h3 className="font-display text-2xl font-bold">{pkg.name}</h3>
            <p className="mt-1 text-sm text-muted">{pkg.description}</p>
            <div className="mt-6 flex items-end gap-1">
              <span className="font-display text-4xl font-bold">
                ₹{pkg.price.toLocaleString("en-IN")}
              </span>
            </div>
            <p className="mt-1 text-xs text-primary">
              ₹{pkg.perSession.toLocaleString("en-IN")} / session · {pkg.sessions} sessions
            </p>
            <ul className="mt-6 flex-1 space-y-3">
              <li className="flex items-start gap-2 text-sm text-foreground/85">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                {pkg.sessions} one-on-one coaching sessions
              </li>
              <li className="flex items-start gap-2 text-sm text-foreground/85">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                Personalized training program
              </li>
              <li className="flex items-start gap-2 text-sm text-foreground/85">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                Progress tracking & check-ins
              </li>
            </ul>
            <Button asChild className="mt-8" variant={i === 1 ? "default" : "outline"}>
              <a href="/contact">Book {pkg.name}</a>
            </Button>
          </div>
        </FadeIn>
      ))}
    </div>
  );
}
