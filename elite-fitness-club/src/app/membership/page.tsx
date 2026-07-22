import type { Metadata } from "next";
import MembershipPlans from "@/components/sections/membership/membership-plans";
import PageHero from "@/components/shared/page-hero";
import SectionHeading from "@/components/shared/section-heading";
import FadeIn from "@/components/shared/fade-in";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Membership",
  description:
    "Compare Elite Fitness Club membership plans — Starter, Elite, and Platinum — and find the one that matches how seriously you train.",
};

const perks = [
  "No long-term contracts, ever",
  "Freeze your plan up to 60 days a year",
  "Switch plans anytime from your dashboard",
  "Access across all 6 club locations",
];

export default function MembershipPage() {
  return (
    <>
      <PageHero
        eyebrow="Membership"
        title="Membership built around how you actually train"
        description="Three plans, no hidden fees, and the freedom to pause, switch, or cancel whenever your life changes."
        image="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1600&auto=format&fit=crop"
      />

      <section className="section-container py-24">
        <MembershipPlans />
      </section>

      <section className="section-container pb-24">
        <div className="glass-panel grid gap-8 p-8 md:grid-cols-2 md:p-12">
          <SectionHeading
            align="left"
            eyebrow="Membership Perks"
            title="Every plan includes these, no exceptions"
          />
          <FadeIn direction="left" className="grid content-center gap-4">
            {perks.map((perk) => (
              <div key={perk} className="flex items-center gap-3 text-foreground/85">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" />
                {perk}
              </div>
            ))}
          </FadeIn>
        </div>
      </section>
    </>
  );
}
