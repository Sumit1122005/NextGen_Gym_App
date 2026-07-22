import type { Metadata } from "next";
import { Briefcase, MapPin, Clock, ArrowRight } from "lucide-react";
import PageHero from "@/components/shared/page-hero";
import SectionHeading from "@/components/shared/section-heading";
import FadeIn from "@/components/shared/fade-in";
import { Button } from "@/components/ui/button";
import { jobOpenings, companyValues } from "@/data/careers";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join the Elite Fitness Club team. Explore open roles in coaching, wellness, operations, and marketing.",
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build your career around helping people change theirs"
        description="We're always looking for coaches and operators who care about outcomes, not just attendance."
        image="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1600&auto=format&fit=crop"
      />

      <section className="section-container py-24">
        <SectionHeading eyebrow="Why Elite" title="What it's like to work here" />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {companyValues.map((value, i) => (
            <FadeIn key={value.id} delay={i * 0.1}>
              <div className="glass-panel h-full p-6">
                <span className="font-mono text-xs text-primary">0{i + 1}</span>
                <h3 className="mt-3 font-display text-lg font-bold">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{value.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="section-container pb-24">
        <SectionHeading
          eyebrow="Open Roles"
          title="Current opportunities"
          description="Don't see the right fit? Send your resume anyway, we'll keep it on file for future openings."
        />
        <div className="mt-14 space-y-4">
          {jobOpenings.map((job, i) => (
            <FadeIn key={job.id} delay={i * 0.05}>
              <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-surface/50 p-6 transition-colors hover:border-primary/30 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {job.department}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold">{job.title}</h3>
                  <p className="mt-1 max-w-xl text-sm text-muted">{job.description}</p>
                  <div className="mt-3 flex flex-wrap gap-4 text-xs text-muted">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-primary" /> {job.location}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-primary" /> {job.type}
                    </span>
                  </div>
                </div>
                <Button variant="outline" asChild className="shrink-0">
                  <a href="/contact">
                    Apply Now <ArrowRight className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="section-container pb-24">
        <div className="glass-panel flex flex-col items-center gap-4 p-10 text-center md:p-16">
          <Briefcase className="h-10 w-10 text-primary" />
          <h2 className="font-display text-2xl font-bold md:text-3xl">
            Don&apos;t see a role that fits?
          </h2>
          <p className="max-w-xl text-muted">
            We're always open to meeting talented coaches and operators. Reach out and tell us how you'd like to contribute.
          </p>
          <Button size="lg" asChild>
            <a href="/contact">Get In Touch</a>
          </Button>
        </div>
      </section>
    </>
  );
}
