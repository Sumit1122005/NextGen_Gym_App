import type { Metadata } from "next";
import { UserCheck, ClipboardList, LineChart, Repeat } from "lucide-react";
import PageHero from "@/components/shared/page-hero";
import SectionHeading from "@/components/shared/section-heading";
import FadeIn from "@/components/shared/fade-in";
import PTPackages from "@/components/sections/personal-training/pt-packages";
import TrainersPreview from "@/components/sections/home/trainers-preview";

export const metadata: Metadata = {
  title: "Personal Training",
  description:
    "One-on-one personal training at Elite Fitness Club — custom programming, dedicated coaching, and packages built around your schedule.",
};

const process = [
  {
    icon: ClipboardList,
    title: "Free Assessment",
    description: "We start with a movement screen and a conversation about your goals and history.",
  },
  {
    icon: UserCheck,
    title: "Coach Match",
    description: "You're paired with a coach whose specialty fits your goals and personality.",
  },
  {
    icon: Repeat,
    title: "Custom Programming",
    description: "Every session is planned in advance and adjusted based on your recovery and progress.",
  },
  {
    icon: LineChart,
    title: "Tracked Progress",
    description: "Monthly check-ins keep your program honest and your results visible.",
  },
];

export default function PersonalTrainingPage() {
  return (
    <>
      <PageHero
        eyebrow="Personal Training"
        title="One coach. One plan. Zero guesswork."
        description="Personal training at Elite Fitness Club means a program built entirely around you, coached by someone who knows your history and adjusts it every single week."
        image="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1600&auto=format&fit=crop"
      />

      <section className="section-container py-24">
        <SectionHeading
          eyebrow="How It Works"
          title="A simple process, built for consistency"
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((step, i) => (
            <FadeIn key={step.title} delay={i * 0.1}>
              <div className="glass-panel h-full p-6 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <step.icon className="h-6 w-6" />
                </span>
                <span className="mt-4 block font-mono text-xs text-primary">
                  Step {i + 1}
                </span>
                <h3 className="mt-1 font-display text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted">{step.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="section-container pb-24">
        <SectionHeading
          eyebrow="Packages"
          title="Pick a coaching package that matches your goal"
          description="Every package includes full access to your coach through the app between sessions."
        />
        <div className="mt-14">
          <PTPackages />
        </div>
      </section>

      <TrainersPreview />
    </>
  );
}
