import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FadeIn from "@/components/shared/fade-in";
import { Button } from "@/components/ui/button";

export default function CtaBanner() {
  return (
    <section className="section-container pb-24">
      <FadeIn>
        <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/15 via-surface to-surface px-8 py-16 text-center md:px-16">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/30 blur-[100px]" />
          <div className="relative">
            <h2 className="font-display text-3xl font-bold leading-tight md:text-5xl">
              Your first session is free.
              <br />
              Your transformation isn&apos;t.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted md:text-lg">
              Walk in for a 3-day trial pass, no card required. See the floor, meet a coach, feel
              the difference.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/membership">
                  Claim Your Free Trial <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="glass" asChild>
                <Link href="/contact">Talk To Us First</Link>
              </Button>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
